export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve the birthday page at the domain root.
    if (url.pathname === "/" || url.pathname === "") {
      url.pathname = "/index.html";
    }

    // Keep the original capitalized URL working too.
    if (url.pathname === "/Index") {
      url.pathname = "/Index.html";
    }

    const assetRequest = new Request(url.toString(), request);
    return env.ASSETS.fetch(assetRequest);
  }
};
