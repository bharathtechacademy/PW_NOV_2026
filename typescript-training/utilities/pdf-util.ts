import fs from 'fs';
import {PDFParse} from 'pdf-parse';

export class PdfUtil {

    static async readPdf(filepath: string): Promise<string> {

        //Verify whether the PDF file exists. 
        if (!fs.existsSync(filepath)) {
            throw new Error(`PDF file not found within the file path : ${filepath}`);
        }

        //If the file is available, read the PDF file and extract the data. 

        //Read the PDF file as a buffer. (Reading the PDF file and converting it into raw byte format )
        const pdfBuffer = fs.readFileSync(filepath);

        //Convert the PDF buffer into Uint8Array. (This can wrap all the byte content into a single file. )
        const pdfUint8Array = new Uint8Array(pdfBuffer);

        //Convert all the bytes collected in `Uint8Array` into a normal string. 
        const pdfData = new PDFParse(pdfUint8Array);
        const pdfText = await pdfData.getText();

        //Return the string from the PDF file. 
        return pdfText.text;        

    }

}

let data =await PdfUtil.readPdf('./files/Pdf.pdf');
console.log(data);

