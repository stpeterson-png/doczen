// Serves the static files that `doczen build` writes into dist/.
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
