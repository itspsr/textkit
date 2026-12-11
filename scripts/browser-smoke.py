"""Exercise an installed browser package in CI (development dependency: Selenium)."""
import hashlib
import json
import os
import sys
from pathlib import Path
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select, WebDriverWait

target = sys.argv[1]
folder = (Path("dist") / target).resolve()
if target == "chromium":
    options = webdriver.ChromeOptions()
    options.binary_location = os.environ["CHROME_BINARY"]
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--load-extension=" + str(folder))
    digest = hashlib.sha256(str(folder).encode()).hexdigest()[:32]
    origin = "chrome-extension://" + "".join(chr(97 + int(c, 16)) for c in digest)
    driver = webdriver.Chrome(options=options)
else:
    options = webdriver.FirefoxOptions()
    options.add_argument("-headless")
    uuid = "881d2de1-93c7-45ce-8422-03bcf571587d"
    options.set_preference("extensions.webextensions.uuids", json.dumps({"textkit@itspsr.github.io": uuid}))
    origin = "moz-extension://" + uuid
    driver = webdriver.Firefox(options=options)
try:
    if target == "firefox":
        driver.install_addon(str(folder.parent / "textkit-firefox.zip"), temporary=True)
    driver.get(origin + "/popup.html")
    driver.find_element(By.ID, "editor").send_keys("Sample text")
    assert driver.find_element(By.ID, "words").text == "2"
    driver.find_element(By.CSS_SELECTOR, ".workspace-link").click()
    WebDriverWait(driver, 10).until(lambda d: len(d.window_handles) == 2)
    driver.switch_to.window(driver.window_handles[-1])
    Select(driver.find_element(By.ID, "tool")).select_by_value("lists")
    driver.find_element(By.ID, "first").send_keys("Patna\nPune")
    driver.find_element(By.ID, "second").send_keys("Pune")
    driver.find_element(By.ID, "run").click()
    assert driver.find_element(By.ID, "result").get_attribute("value") == "Patna"
finally:
    driver.quit()
