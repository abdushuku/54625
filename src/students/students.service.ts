import { Injectable } from '@nestjs/common';
import { Response } from 'express';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Repository, In } from 'typeorm';
import * as ExcelJS from 'exceljs';

@Injectable()
export class StudentsService {
  constructor(@InjectRepository(Student) private studentRepository: Repository<Student>) { }
  async findAll() {
    return await this.studentRepository.find();
  }

  async findOne(student_id: string) {
    const student = await this.studentRepository.findOne({ where: { student_id } });
    return student;
  }

  async compareStudents(studentIDs: (string | number)[]) {
    // Frontdan kelgan ID larni STRING formatga o‘tkazamiz
    const ids = studentIDs.map(id => String(id));

    // Bazadagi studentlar
    const students = await this.studentRepository.find();

    // Bazadagi studentID larni STRING qilib olamiz
    const existingSet = new Set(
      students
        .map(s => s.student_id)
        .filter(id => id !== null)
        .map(id => String(id))
    );
    console.log('Existing IDs in DB:', existingSet);
    const missingIDs = Array.from(existingSet).filter(id => !ids.includes(id));
    const missingStudents = await this.studentRepository.find({
      where: {
        student_id: In(missingIDs)
      }
    });


    return { missingIDs, missingStudents };
  }
  async generateExcel(students: any[], res: Response) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Students');

    // HEADER ROW
    const headerRow = worksheet.addRow(['Ism Familiya']);
    headerRow.font = { bold: true, size: 14 };
    headerRow.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF1F4E78' }, // ko‘k rang
    };
    headerRow.alignment = { horizontal: 'center' };
    headerRow.height = 20;

    // DATA ROWS
    students.forEach(s => {
      const row = worksheet.addRow([
        `${s.first_name} ${s.last_name}`,
      ]);
    })
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader('Content-Disposition', 'attachment; filename=students.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  }



}




