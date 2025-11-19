const xlsx = require("xlsx");

// Path to your Excel file
const filePath = "./employee_data.xlsx";

function readExcelFile(path) {
    // Read workbook
    const workbook = xlsx.readFile(path);

    // Get the first sheet name
    const sheetName = workbook.SheetNames[0];

    // Convert sheet to JSON
    const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    return sheetData;
}

const employees = readExcelFile(filePath);

console.log("Employee Data:\n", employees);
