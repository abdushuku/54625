const db = require('../Model/db');
const exceljs = require('exceljs');
async function AllStudents() {
    try {
        const response = await db.query('SELECT * FROM students');
        return response.rows;
    } catch (error) {
        console.error('Error fetching students:', error);
        throw error;
    }
}
const getAllStudents = async (req, res) => {
    try {
        const students = await AllStudents();
        res.status(200).json(students);
    } catch (error) {
        console.error('Error in getAllStudents:', error);
        res.status(500).json({ message: error.message });
    }
};


const find_one = async (req, res) => {
    try {
        const { id } = req.body;

        const student = await db.query(
            'SELECT * FROM students WHERE student_id = $1',
            [id]
        );

        res.status(200).json(student.rows[0] || null);
    } catch (error) {
        console.error('Error in find_one:', error);
        res.status(500).json({ message: error.message });
    }
};

const updateStudentFromDatabase = async (req, res) => {
    try {
        const { id } = req.params;
        const { student_id } = req.body;
        const updatedStudent = await db.query(
            'UPDATE students SET student_id = $1 WHERE id = $2 RETURNING *',
            [student_id, id]
        );
        res.status(200).json(updatedStudent.rows[0]);
    } catch (error) {
        console.error('Error in updateStudentFromAPI:', error);
        res.status(500).json({ message: error.message });
    }
}


const generateExcelReport = async (req, res) => {
    try {
        const { students } = req.body;
        const workbook = new exceljs.Workbook();
        const worksheet = workbook.addWorksheet('Students');

        const headerRow = worksheet.addRow(['Ism Familiya']);
        headerRow.font = { bold: true, size: 14,  };
        headerRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF1F4E78' }, // ko‘k rang
        };
        headerRow.alignment = { horizontal: 'center' };
        headerRow.height = 20;
        students.forEach(s => {
      const row = worksheet.addRow([
        `${s.first_name} ${s.last_name}`,
      ]);
    })
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader('Content-Disposition', 'attachment; filename=students.xlsx')
    } catch (error) {

    }

}

module.exports = {
    getAllStudents,
    find_one,
    updateStudentFromDatabase,
    generateExcelReport
}