function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function makeAttachment({ label, url }) {
  if (typeof url !== "string" || !url.trim()) return null;

  // Repository files stay under this site's path even on a project Pages URL.
  if (!url.startsWith("files/") && !/^https?:\/\//i.test(url)) return null;

  const item = element("li");
  const link = element("a", label || "Open file");
  link.href = url;
  item.append(link);
  return item;
}

function makeEntry(entry) {
  const article = element("article");
  article.className = "entry";
  article.append(element("h3", entry.title));

  if (entry.summary) article.append(element("p", entry.summary));

  if (entry.writeup) {
    const details = element("details");
    details.append(element("summary", "Read the write-up"), element("p", entry.writeup));
    article.append(details);
  }

  const attachments = element("ul");
  attachments.className = "attachments";
  for (const attachment of entry.links || []) {
    const item = makeAttachment(attachment);
    if (item) attachments.append(item);
  }
  if (attachments.children.length) article.append(attachments);

  return article;
}

for (const list of document.querySelectorAll("[data-list]")) {
  const entries = window.portfolioContent?.[list.dataset.list] || [];
  const published = entries.filter((entry) => entry?.title?.trim());
  if (published.length) list.replaceChildren(...published.map(makeEntry));
}
