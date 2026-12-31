# -*- coding: utf-8 -*-
"""构建单文件 index.html。

- 校验 20 张 SVG 的 XML 合法性；
- 给每张 SVG 的 class / id 加文件前缀，避免内联后样式与 id 冲突；
- 内联 CSS、JS 和 20 张 SVG，输出完全离线的单文件展示页。
"""
import re
import sys
import xml.dom.minidom
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SVG_DIR = ROOT / "svg"
TOOLS = ROOT / "tools"
TEMPLATE = TOOLS / "template.html"
CSS = TOOLS / "style.css"
JS = TOOLS / "app.js"


def prefix_svg(content: str, num: str) -> str:
    prefix = f"c{num}-"

    # class 属性与对应 CSS 选择器一起加前缀
    content = re.sub(
        r'class="([^"]+)"',
        lambda m: 'class="' + " ".join(prefix + name for name in m.group(1).split()) + '"',
        content,
    )

    def scope_css(match: re.Match) -> str:
        css = re.sub(
            r"(?<![\w-])\.([A-Za-z_][\w-]*)",
            lambda m: "." + prefix + m.group(1),
            match.group(2),
        )
        return match.group(1) + css + match.group(3)

    content = re.sub(r"(<style[^>]*>)([\s\S]*?)(</style>)", scope_css, content)

    # id 及其引用加前缀
    ids = sorted(set(re.findall(r'\bid="([^"]+)"', content)), key=len, reverse=True)
    for ident in ids:
        content = content.replace(f'id="{ident}"', f'id="{prefix}{ident}"')
        content = content.replace(f"url(#{ident})", f"url(#{prefix}{ident})")
        content = content.replace(f'href="#{ident}"', f'href="#{prefix}{ident}"')
    content = re.sub(
        r'aria-labelledby="([^"]+)"',
        lambda m: 'aria-labelledby="' + " ".join(prefix + t for t in m.group(1).split()) + '"',
        content,
    )
    return content


def main() -> None:
    files = sorted(SVG_DIR.glob("*.svg"))
    if len(files) != 20:
        raise SystemExit(f"expected 20 svg files, got {len(files)}")

    parts = []
    for file in files:
        content = file.read_text(encoding="utf-8")
        try:
            xml.dom.minidom.parseString(content)
        except Exception as exc:  # noqa: BLE001
            raise SystemExit(f"{file.name}: invalid XML: {exc}") from exc
        if "<title" not in content or "<desc" not in content or 'role="img"' not in content:
            raise SystemExit(f"{file.name}: missing accessible title/desc/role")
        num = file.name[:2]
        parts.append(f'<template class="svg-template" id="svg-{num}">{prefix_svg(content, num)}</template>')

    template = TEMPLATE.read_text(encoding="utf-8")
    out = template.replace("/*__INLINE_CSS__*/", CSS.read_text(encoding="utf-8").strip())
    out = out.replace("/*__INLINE_JS__*/", JS.read_text(encoding="utf-8").strip())
    out = out.replace("<!--__SVGS__-->", "\n".join(parts))

    ids = re.findall(r'\bid="([^"]+)"', out)
    duplicates = sorted({ident for ident in ids if ids.count(ident) > 1})
    if duplicates:
        raise SystemExit("duplicate ids: " + ", ".join(duplicates[:10]))

    for needle in ("<link ", "<script src=", "@import", "http://fonts.googleapis", "https://fonts.googleapis"):
        if needle in out:
            raise SystemExit(f"unexpected external reference: {needle}")

    (ROOT / "index.html").write_text(out, encoding="utf-8")
    print(f"BUILT: index.html ({len(out)} chars, {len(files)} svg, unique ids)")


if __name__ == "__main__":
    main()
