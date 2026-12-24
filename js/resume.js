/* Experience, education and software lists on the Resume sheet. */
(function (App) {
  "use strict";

  function createJob(job) {
    const block = App.element("div", "job");

    const heading = App.element("div");
    heading.appendChild(App.element("strong", "", job.role));
    heading.append(`, ${job.company}`);
    block.appendChild(heading);

    if (job.period) block.appendChild(App.element("span", "period", job.period));

    const notes = App.element("ul", "plain");
    (job.notes || []).forEach((note) => notes.appendChild(App.element("li", "", note)));
    block.appendChild(notes);
    return block;
  }

  function createSchool({ school, course }) {
    const item = App.element("li");
    item.append(App.element("strong", "", school), App.element("span", "", course));
    return item;
  }

  App.initResume = function (site) {
    const resume = site.resume;
    App.byId("resume-next").hidden = !resume.nextStep;
    resume.experience.forEach((job) => App.byId("experience").appendChild(createJob(job)));
    resume.education.forEach((entry) => App.byId("education").appendChild(createSchool(entry)));
    resume.software.forEach((name) => App.byId("software").appendChild(App.element("li", "", name)));
  };
})(window.App);
