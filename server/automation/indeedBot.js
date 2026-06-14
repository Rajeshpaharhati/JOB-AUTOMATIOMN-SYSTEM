const { chromium } = require("playwright");
const AppliedJob = require("../models/AppliedJob");
const sendMail = require("../utils/sendMail");

const indeedBot = async (keyword, resumePath) => {

  const browser = await chromium.launch({
    headless: false,
    slowMo: 1000,
  });

  const context = await browser.newContext();

  const page = await context.newPage();

  // OPEN INDEED

  await page.goto("https://www.indeed.com");

  // SEARCH JOB

  await page.fill('input[name="q"]', keyword);

  await page.keyboard.press("Enter");

  await page.waitForTimeout(5000);

  // GET JOB CARDS

  const jobs = await page.locator(".job_seen_beacon");

  const count = await jobs.count();

  console.log("Jobs Found:", count);

  for (let i = 0; i < Math.min(count, 5); i++) {

    try {

      const job = jobs.nth(i);

      await job.click();

      await page.waitForTimeout(5000);

      console.log("Opened Job:", i + 1);

      // FIND APPLY BUTTON

      const applyButton = page.locator(
        'button:has-text("Apply"), a:has-text("Apply")'
      );

      const applyCount = await applyButton.count();

      if (applyCount > 0) {

        console.log("Apply Button Found");

        await applyButton.first().click();

        await page.waitForTimeout(5000);

        // HANDLE NEW TAB

        const pages = context.pages();

        const applyPage = pages[pages.length - 1];

        await applyPage.waitForTimeout(5000);

        console.log("Application Page Opened");

        // FILE UPLOAD

        const fileInput = applyPage.locator(
          'input[type="file"]'
        );

        const uploadCount = await fileInput.count();

        if (uploadCount > 0) {

          await fileInput.first().setInputFiles(
            resumePath
          );

          console.log("Resume Uploaded");

        } else {

          console.log("No Upload Input Found");
        }

        // SUBMIT BUTTON

        const submitBtn = applyPage.locator(
          'button:has-text("Submit"), button:has-text("Continue"), button:has-text("Next")'
        );

        const submitCount = await submitBtn.count();

        if (submitCount > 0) {

          await submitBtn.first().click();

          console.log("Application Submitted");
        }

        // STORE HISTORY

        await AppliedJob.create({
          company: "Indeed",
          role: keyword,
          status: "Applied",
        });

      } else {

        console.log("No Apply Button");

        await AppliedJob.create({
          company: "Indeed",
          role: keyword,
          status: "Skipped",
        });
      }

    } catch (error) {

      console.log("ERROR:", error.message);
    }
  }

  // SEND MAIL

  await sendMail(
    "yourgmail@gmail.com",
    "Automation Completed",
    "Job automation completed successfully"
  );

  console.log("Mail Sent");

  await browser.close();
};

module.exports = indeedBot;