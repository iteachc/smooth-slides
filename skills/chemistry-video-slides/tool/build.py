"""python build.py "<name>.lesson.js"  ->  "<name>.html" beside it (one offline file)."""
import pathlib, re, sys
here = pathlib.Path(__file__).parent
src = pathlib.Path(sys.argv[1])
lesson = src.read_text(encoding="utf8")
title = re.search(r"const TITLE='([^']+)'", lesson).group(1)
html = (here / "shell.html").read_text(encoding="utf8")
for mark, text in (("/*TITLE*/", title), ("/*KIT*/", (here / "kit.js").read_text(encoding="utf8")), ("/*LESSON*/", lesson)):
    assert html.count(mark) == 1, mark
    html = html.replace(mark, text)
out = src.with_name(src.name.replace(".lesson.js", ".html"))
out.write_text(html, encoding="utf8", newline="\n")
print("built", out.name)
