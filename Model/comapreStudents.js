const db = require('../Model/db'); // Postgres client

async function compareStudents(req, res) {
    try {
        const { studentIDs } = req.body;

        const ids = studentIDs.map(id => String(id));

        const result = await db.query('SELECT student_id FROM students');
        const students = result.rows;

        const existingSet = new Set(
            students
                .map(s => s.student_id)
                .filter(id => id !== null)
                .map(id => String(id))
        );

        const missingIDs = Array.from(existingSet).filter(id => !ids.includes(id));
       
        const missingStudents = await db.query(
            'SELECT * FROM students WHERE student_id = ANY($1)',
            [missingIDs]
        ).then(res => res.rows);

        return res.status(200).json({ missingIDs, missingStudents });
    } catch (error) {
        console.error('Error in compareStudents:', error);
        return res.status(500).json({ message: error.message });
    }
}

module.exports = { compareStudents };
