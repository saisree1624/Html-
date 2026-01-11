const path = require("path");

module.exports = {
  entry: path.resolve(__dirname, "src/index.js"),
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    publicPath: "/",
    clean: true,
  },
  devtool: "source-map",
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: { loader: "babel-loader" },
      },
      { test: /\.css$/, use: ["style-loader", "css-loader"] },
      { test: /\.scss$/, use: ["style-loader", "css-loader"] }, // keep simple
    ],
  },
  resolve: { extensions: [".js", ".jsx"] },
  devServer: {
    static: { directory: path.resolve(__dirname, "public") },
    port: 8080,
    historyApiFallback: true,
    hot: true,
  },
};
