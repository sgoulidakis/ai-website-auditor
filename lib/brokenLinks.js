export async function checkBrokenLinks(
  links
) {
  const brokenLinks = [];

  for (const link of links) {
    try {
      const response = await fetch(link, {
        method: "HEAD",
      });

      if (response.status >= 400) {
        brokenLinks.push({
          url: link,
          status: response.status,
        });
      }
    } catch {
      brokenLinks.push({
        url: link,
        status: "Failed",
      });
    }
  }

  return brokenLinks;
}