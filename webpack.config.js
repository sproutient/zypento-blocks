const path = require('path');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyWebpackPlugin = require('copy-webpack-plugin');
var glob = require('glob');

function getEntries(pattern) {
    const entries = {};
    glob.sync(pattern).forEach((file) => {
      const outputFileKey = path.basename(file);
      entries[outputFileKey] = path.join(__dirname, file);
    });
  
    return entries;
}

function getStyleEntries() {
    const entries = {};
    const scssFiles = glob.sync('./assets/js/src/blocks/**/*.scss'); // Adjust the path pattern accordingly
    scssFiles.forEach(file => {
      const name = file.replace('./assets/js/src/blocks/', '').replace('.scss', '');
      entries[name] = file;
    });
    return entries;
}

module.exports = [

	{
		output: {
			  path: path.resolve(__dirname, 'assets/css/'),
			  filename: 'admin1.css',
		},
		name: 'admin-css',
		entry: ['./assets/css/src/admin.scss'],
		mode: 'production',
		plugins: [new MiniCssExtractPlugin({ filename: 'admin.css' })],
		module: {
			rules: [
			  {
				test: /\.(scss|css)$/,
				use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader", "sass-loader"]
			  }
			]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/'),
			  filename: 'js/admin.js',
		},
		name: 'admin-js',
		entry: ['./assets/js/src/admin.js'],
		mode: 'production',
		module: {
		  rules: [
			{
			  test: /\.js$/,
			  exclude: /node_modules/,
			  use: {
				loader: 'babel-loader',
			  }
			}
		  ]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/css/'),
			  filename: 'blockeditor1.css',
		},
		name: 'blockeditor-css',
		entry: ['./assets/css/src/blockeditor.scss'],
		mode: 'production',
		plugins: [new MiniCssExtractPlugin({ filename: 'blockeditor.css' })],
		module: {
			rules: [
			  {
				test: /\.(scss|css)$/,
				use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader", "sass-loader"]
			  }
			]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/'),
			  filename: 'js/blockeditor.js',
		},
		name: 'blockeditor-js',
		entry: ['./assets/js/src/blockeditor.js'],
		mode: 'production',
		module: {
		  rules: [
			{
			  test: /\.js$/,
			  exclude: /node_modules/,
			  use: {
				loader: 'babel-loader',
			  }
			}
		  ]
		}		
	},
    {
        entry: glob.sync('./assets/js/src/blocks/**/*.js').reduce((acc, path) => {
            if ( ! path.includes("editor.js") && ! path.includes("save.js") && ! path.includes("edit.js") ) {
                acc[path.replace("assets/js/src/blocks/", "")] = path;
            }
            return acc;
        }, {}),
        mode: 'production',
        context: __dirname,
        output: {
          path: path.join(__dirname, '/assets/js/blocks'),
          filename: '[name]',
        },
        name: 'btest-js',
        module: {
          rules: [
			{
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                  loader: 'babel-loader',
                }
            }
          ]
        },
        resolve: {
          extensions: [".ts", ".js"]
        }
    },
    {
        entry: glob.sync('./assets/js/src/admin/features/**/*.js').reduce((acc, path) => {
            if ( ! path.includes("bundle") ) {
                acc[path.replace("assets/js/src/admin/features/", "")] = path;
            }
            return acc;
        }, {}),
        mode: 'production',
        context: __dirname,
        output: {
          path: path.join(__dirname, '/assets/js/features'),
          filename: '[name]',
        },
        name: 'features-js',
        module: {
          rules: [
			{
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                  loader: 'babel-loader',
                }
            }
          ]
        },
        resolve: {
          extensions: [".ts", ".js"]
        }
    },
	{
		output: {
            path: path.join(__dirname, '/assets/js/blocks'),
            filename: '[name]',
		},
		name: 'btest2-css',
        entry: glob.sync('./assets/js/src/blocks/**/*.scss').reduce((acc, path) => {
            acc[path.replace("assets/js/src/blocks/", "")] = path;
            return acc;
        }, {}),
		mode: 'production',
		plugins: [new MiniCssExtractPlugin({ filename: 'blocks.css' })],
		module: {
			rules: [
			  {
				test: /\.(scss|css)$/,
				use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader", "sass-loader"]
			  }
			]
		},
        resolve: {
            extensions: [".scss"]
        }		
	},
    {
        name: 'btest3-css',
        mode: 'production',
        entry: getStyleEntries(),
        output: {
            path: path.resolve(__dirname, 'assets/js/blocks'),
            filename: '[name]-css-bundle.js', // or your desired output filename
        },
        module: {
        rules: [
          {
                test: /\.scss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                        'css-loader',
                        'sass-loader'
                    ]
                }
            ]
        },
        plugins: [
            new MiniCssExtractPlugin({
                filename: '[name].css', // Output filename pattern for the CSS files
            }),
        ],
        resolve: {
            extensions: [".scss"]
        }
    },
    {
        mode: 'production',
        name: 'btest4-js',
        entry: './assets/js/src/blocks.js',
        output: {
            clean: true,
        },
        plugins: [
            new CopyWebpackPlugin({
                patterns: [{ 
                    from: path.resolve(__dirname, './assets/js/src/blocks'),
                    to: path.resolve(__dirname, './assets/js/blocks'),
                    globOptions: {
                        dot: true,
                        gitignore: true,
                        ignore: ["**/*.js","**/*.scss",],
                    },
                }],
            }),
        ],
    },
	{
		output: {
			  path: path.resolve(__dirname, 'assets/css/'),
			  filename: 'blocks1.css',
		},
		name: 'block-css',
		entry: ['./assets/css/src/blocks.scss'],
		mode: 'production',
		plugins: [new MiniCssExtractPlugin({ filename: 'blocks.css' })],
		module: {
			rules: [
			  {
				test: /\.(scss|css)$/,
				use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader", "sass-loader"]
			  }
			]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/'),
			  filename: 'js/blocks.js',
		},
		name: 'blocks-js',
		entry: ['./assets/js/src/blocks.js'],
		mode: 'production',
		module: {
		  rules: [
			{
			  test: /\.js$/,
			  exclude: /node_modules/,
			  use: {
				loader: 'babel-loader',
			  }
			}
		  ]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/css/'),
			  filename: 'public1.css',
		},
		name: 'public-css',
		entry: ['./assets/css/src/public.scss'],
		mode: 'production',
		plugins: [new MiniCssExtractPlugin({ filename: 'public.css' })],
		module: {
			rules: [
			  {
				test: /\.(scss|css)$/,
				use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader", "sass-loader"]
			  }
			]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/'),
			  filename: 'js/public.js',
		},
		name: 'public-js',
		entry: ['./assets/js/src/public.js'],
		mode: 'production',
		module: {
		  rules: [
			{
			  test: /\.js$/,
			  exclude: /node_modules/,
			  use: {
				loader: 'babel-loader',
			  }
			}
		  ]
		}		
	},
	{
		output: {
			  path: path.resolve(__dirname, 'assets/'),
			  filename: 'js/blockeditor-assist.js',
		},
		name: 'blockeditor-assist-js',
		entry: ['./assets/js/src/admin/blockeditor-assist.js'],
		mode: 'production',
		module: {
		  rules: [
			{
			  test: /\.js$/,
			  exclude: /node_modules/,
			  use: {
				loader: 'babel-loader',
			  }
			}
		  ]
		}		
	}
	
];