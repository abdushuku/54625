import { Controller, Get, Post, Body, Patch, Param, Delete, Res } from '@nestjs/common';
import { Response } from 'express';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}
  @Get('all')
  findAll() {
    return this.studentsService.findAll();
  }

  @Get('find')
  findOne(@Body('student_id') student_id: string) {
    return this.studentsService.findOne(student_id);
  }

@Post('check-students')
checkStudents(@Body() students: { student_id: number }[]) {
  const studentIds = students.map(student => student.student_id);
  return this.studentsService.compareStudents(studentIds);
}

@Post('download-excel')
async downloadExcel(
  @Body() body: { students: any[] }, 
  @Res() res: Response
) {
  return this.studentsService.generateExcel(body.students, res);
}
}
