module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        ink: "#0F2A43",
        tl: "#14B8A6",
        co: "#E8643F"
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "sans-serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"]
      }
    }
  }
};
