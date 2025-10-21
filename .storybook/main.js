const path = require('path');

const lessRegex = /\.less$/;
const lessModuleRegex = /\.module\.less$/;

function getLoaderForStyle(cssOptions) {
  return [
    {
      loader: 'style-loader',
    },
    {
      loader: 'css-loader',
      options: cssOptions,
    },
    {
      loader: 'less-loader',
      options: {
        lessOptions: {
          javascriptEnabled: true,
        },
      },
    },
  ];
}

module.exports = {
  stories: ['../src/components/**/*.stories.@(js|jsx|ts|tsx|vue)'],
  addons: ['@storybook/addon-links', '@storybook/addon-essentials'],

  webpackFinal: async (config) => {
    // 别名配置
    config.resolve.alias['components_lib2'] = path.resolve(
      __dirname,
      '../components'
    );
    config.resolve.alias['@'] = path.resolve(__dirname, '../src');

    config.module.rules.push({
      test: lessRegex,
      exclude: lessModuleRegex,
      use: getLoaderForStyle(),
    });

    config.module.rules.push({
      test: lessModuleRegex,
      use: getLoaderForStyle({ modules: true }),
    });

    config.module.rules.push({
      test: /\.svg$/,
      use: ['vue-loader', 'vue-svg-loader'],
    });

    config.devServer = {
      proxy: {
        '/api': {
          target: 'https://erp-dev.nbrowan.com',
          changeOrigin: true,
          pathRewrite: { '^/api': '/api' },
        },
      },
    };

    return config;
  },
};
