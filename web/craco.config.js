module.exports = {
  jest: {
    configure: config => {
      // Jest 27 does not resolve React Router's DOM subpath export.
      const router = require('module').createRequire(require.resolve('react-router-dom'));
      const manifest = router('react-router/package.json');
      config.moduleNameMapper['^react-router/dom$'] = require('path').resolve(
        require('path').dirname(router.resolve('react-router/package.json')),
        manifest.exports['./dom'].default.default
      );
      return config;
    },
  },
  style: {
    postcss: {
      loaderOptions: options => {
        options.postcssOptions.plugins = options.postcssOptions.plugins.map(
          plugin => plugin === 'tailwindcss' ? '@tailwindcss/postcss' : plugin
        );
        return options;
      },
    },
  },
};
