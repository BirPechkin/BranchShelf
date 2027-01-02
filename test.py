import shutil, pathlib, tempfile
from playwright.sync_api import sync_playwright
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    browser = pw.chromium.launch(args=["--no-sandbox"])
    p = browser.new_page()
    errors = []
    p.on("pageerror", lambda e: errors.append(e))
    p.goto(pathlib.Path("index.html").resolve().as_uri())
    p.select_option("#lang","en")
    assert not p.locator("#mode").is_visible()
    p.click("#startDemo")
    assert "tea" in p.inner_text("article")
    p.select_option("article select:first-child", "b")
    assert "map" in p.inner_text("article")
    p.fill("#search","MEMORY")
    assert p.locator("article select:first-child option").count() == 1
    with p.expect_download() as download:
        p.click("nav button")
    path = pathlib.Path(tmp)/"out.md"
    download.value.save_as(path)
    assert "map" in path.read_text() and "tea" not in path.read_text()
    p.set_input_files("#file",dict(name="bad.json",mimeType="application/json",buffer=b'{}'))
    p.wait_for_selector("text=Cannot read this JSON")
    p.set_input_files("#file",dict(name="sample.json",mimeType="application/json",buffer=b'[{"mapping":{"a":{"message":{"author":{"role":"user"},"content":{"parts":["<img>"]}}}}}]'))
    p.wait_for_selector("article p")
    p.wait_for_function("document.querySelector('article p').textContent === '<img>'")
    assert not p.locator("img").count()
    assert not p.evaluate("parse({mapping:{a:{parent:'a'}}})")
    p.goto(pathlib.Path("index.html").resolve().as_uri()+"?test#demo")
    toggle=p.locator("article input[type=checkbox]")
    toggle.check()
    assert p.locator("article p:visible").count()==2
    with p.expect_download() as whole:
        p.locator("article button").first.click()
    assert "Suggest a quiet" in pathlib.Path(whole.value.path()).read_text()
    p.fill("#search","console.log")
    p.check("#code")
    p.select_option("article select:nth-of-type(2)", "c")
    toggle.check()
    assert "console.info" in p.inner_text("article")
    assert p.locator("article p:visible").count()==2
    for lang in p.locator("#lang option").evaluate_all("els=>els.map(e=>e.value)"):
        p.select_option("#lang",lang)
        assert "undefined" not in p.inner_text("article")
        toggle.check()
    assert not errors, errors
    browser.close()
    print("Browser checks passed")
