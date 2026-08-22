/* Dheeraj Chandra — Portfolio v3
   Content rendering and progressive navigation. */
(function () {
  "use strict";

  const data = window.PORTFOLIO || {};
  const query = (selector, context = document) => context.querySelector(selector);
  const element = (tag, className, textContent) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent != null) node.textContent = textContent;
    return node;
  };

  const safeUrl = (value, schemes = ["https:"]) => {
    try {
      const parsed = new URL(value);
      return schemes.includes(parsed.protocol) ? parsed.href : null;
    } catch {
      return null;
    }
  };

  function render() {
    const profile = data.PROFILE || {};

    query("#heroIntro").textContent = profile.intro || "";
    query("#heroIntro2").textContent = profile.intro2 || "";
    query("#contactAvail").textContent = profile.availability || "";
    query("#contactMail").textContent = profile.email || "";

    const projectList = query("#workList");
    projectList.replaceChildren();
    (data.PROJECTS || []).forEach((project, index) => {
      if (!project?.name || !project?.blurb) {
        throw new Error(`Incomplete project entry at index ${index}`);
      }

      const card = element("article", "project-card");
      const body = element("div", "card-body");
      const heading = element("div", "card-heading");
      heading.append(
        element("h3", "card-name", project.name),
        element("span", "card-year", project.year || "")
      );
      body.append(heading, element("p", "card-copy", project.blurb));

      const technologies = element("ul", "card-tech");
      technologies.setAttribute("aria-label", `${project.name} technologies`);
      for (const technology of project.stack || []) technologies.append(element("li", null, technology));
      body.append(technologies);

      const links = element("div", "card-links");
      const repository = safeUrl(project.repo);
      if (repository) {
        const source = element("a", "card-link", "Source");
        source.href = repository;
        source.target = "_blank";
        source.rel = "noopener";
        source.setAttribute("aria-label", `${project.name} source`);
        links.append(source);
      }

      const live = project.live ? safeUrl(project.live) : null;
      if (live) {
        const liveLink = element("a", "card-link strong", "Live");
        liveLink.href = live;
        liveLink.target = "_blank";
        liveLink.rel = "noopener";
        liveLink.setAttribute("aria-label", `${project.name} live site`);
        links.append(liveLink);
      }

      card.append(element("span", "card-index", String(index + 1).padStart(2, "0")), body, links);
      projectList.append(card);
    });

    const aboutText = query("#aboutText");
    aboutText.replaceChildren();
    for (const paragraph of data.ABOUT || []) aboutText.append(element("p", null, paragraph));

    const stackGrid = query("#stackGrid");
    stackGrid.replaceChildren();
    for (const [group, tools] of Object.entries(data.STACK || {})) {
      const groupCard = element("article", "stack-group");
      groupCard.append(element("h3", null, group));
      const list = element("ul", "stack-list");
      for (const tool of tools) list.append(element("li", null, tool));
      groupCard.append(list);
      stackGrid.append(groupCard);
    }

    const timeline = query("#timeline");
    timeline.replaceChildren();
    for (const role of data.EXPERIENCE || []) {
      const item = element("article", "timeline-item");
      const row = element("div", "timeline-row");
      const heading = element("h3", null, role.role);
      heading.append(element("span", "organization", ` · ${role.org}`));
      row.append(heading, element("span", "period", role.period));
      item.append(row, element("p", null, role.detail));
      timeline.append(item);
    }

    const mailHref = profile.email ? safeUrl(`mailto:${profile.email}`, ["mailto:"]) : null;
    if (!mailHref) throw new Error("A valid contact email is required.");
    query("#contactMail").href = mailHref;

    const contactLinks = query("#contactLinks");
    contactLinks.replaceChildren();
    [
      { label: "GitHub", href: safeUrl(profile.github) },
      { label: "LinkedIn", href: safeUrl(profile.linkedin) },
      { label: "LeetCode", href: safeUrl(profile.leetcode) }
    ].forEach(({ label, href }) => {
      if (!href) return;
      const link = element("a", "contact-link", label);
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", `Open ${label}`);
      contactLinks.append(link);
    });

    const emailLink = element("a", "contact-link", "Email");
    emailLink.href = mailHref;
    emailLink.setAttribute("aria-label", "Send email");
    contactLinks.append(emailLink);
  }

  function setupNavigationState() {
    const links = [...document.querySelectorAll("nav[aria-label='Primary'] a")];
    const sections = [...document.querySelectorAll("main section[id]")];

    const setActive = () => {
      const position = window.scrollY + window.innerHeight * 0.35;
      let currentId = "";
      for (const section of sections) {
        if (position >= section.offsetTop && position < section.offsetTop + section.offsetHeight) {
          currentId = section.id;
        }
      }
      links.forEach((link) => {
        const isActive = link.hash === `#${currentId}`;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    };

    setActive();
    window.addEventListener("scroll", setActive, { passive: true });
    window.addEventListener("resize", setActive, { passive: true });
  }

  function init() {
    render();
    setupNavigationState();
    document.documentElement.classList.add("ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
