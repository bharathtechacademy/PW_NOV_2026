//Modules in TS

//In TypeScript, each and every file will be treated as an independent component. Whenever we want to share any data or function from one file to another file, we are going to convert these files as a module, and then we are going to export the data.


//Whenever we want to import or export the data in JavaScript or TypeScript, first we need to make some changes in the configuration file. 


//In the package.json file, we need to set the "type" to "module" to enable ES module support.

// {
//     "type": "module"
// }

//In the tsconfig.json file, we need to set "allowImportingTsExtensions" to true and "noEmit" to true to enable proper module support for TypeScript files.

// {
//     "allowImportingTsExtensions": true,
//     "noEmit": true,
// }