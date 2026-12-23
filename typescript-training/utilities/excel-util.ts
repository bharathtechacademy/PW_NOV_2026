import fs from 'fs';
import xlsx from 'xlsx';

export class ExcelUtil {

    //Method to read the data from an Excel sheet 
    static readExcel(filePath:string, sheetName:string): any[] {

        //Verify whether the Excel file exists. 
        if(!fs.existsSync(filePath)){ //File is not available within the given path. 
            throw new Error(`File is not found in the path. : ${filePath}`);
        }

        //If the file is available, read the Excel file. 
        const workbook = xlsx.readFile(filePath);

        //Get the specific sheet from the Excel file. 
        const sheet = workbook.Sheets[sheetName];

        //Verify whether the given sheet exists within the workbook. 
        if(!sheet){
            throw new Error(`Sheet ${sheet} is not found in the excel file`);
        }

        //Read the complete data from the given sheet and convert it into JSON format. 
        return xlsx.utils.sheet_to_json(sheet);
    }


}

//Access the common method and read the data from Excel. 
let data = ExcelUtil.readExcel('./files/TestData.xlsx', 'Sheet1');
console.log(data); //Print the data read from the Excel sheet.