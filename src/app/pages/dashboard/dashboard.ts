import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { SupabaseService } from '../../services/supabase';

@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {

  students: any[] = [];

  pdfs: any[] = [];

  mathsProgress: any[] = [];

  searchText = '';

  // Maths Progress

  mathsStudentName = '';

  mathsChapterName = '';

  mathsMarks = 0;

  // Student Form

  student = {

    full_name: '',

    roll_number: '',

    section: '',

    attendance: 0

  };

  // PDF Form

  pdfUrl = '';

  subjectName = '';

  chapterName = '';

  constructor(
    private supabase: SupabaseService
  ) { }

  async ngOnInit() {

    await this.loadStudents();

    await this.loadPDFs();

    await this.loadMathsProgress();

  }

  // LOAD STUDENTS

  async loadStudents() {

    const { data, error } =
      await this.supabase.getStudents();

    if (error) {

      console.log(error);

      return;

    }

    this.students = data || [];

  }

  // LOAD PDFS

  async loadPDFs() {

    const { data, error } =
      await this.supabase.getPDFs();

    if (error) {

      console.log(error);

      return;

    }

    this.pdfs = data || [];

  }

  // LOAD MATHS PROGRESS

  async loadMathsProgress() {

    const { data, error } =
      await this.supabase.getMathsProgress();

    if (error) {

      console.log(error);

      return;

    }

    this.mathsProgress = data || [];

  }

  // ADD STUDENT

  async addStudent() {

    const studentData = {

      full_name: this.student.full_name,

      roll_number: this.student.roll_number,

      section: this.student.section,

      attendance: this.student.attendance

    };

    const { data, error } =
      await this.supabase.addStudent(studentData);

    if (error) {

      alert(error.message);

      return;

    }

    // INSTANT UI UPDATE

    if (data) {

      this.students.unshift(data[0]);

    }

    // RESET FORM

    this.student = {

      full_name: '',

      roll_number: '',

      section: '',

      attendance: 0

    };

  }

  // UPLOAD PDF

  async uploadPDF() {

    const pdfData = {

      subject_name: this.subjectName,

      chapter_name: this.chapterName,

      file_name: 'PDF',

      file_url: this.pdfUrl

    };

    const { data, error } =
      await this.supabase.savePDF(pdfData);

    if (error) {

      alert(error.message);

      return;

    }

    // INSTANT UI UPDATE

    if (data) {

      this.pdfs.unshift(data[0]);

    }

    // RESET

    this.subjectName = '';

    this.chapterName = '';

    this.pdfUrl = '';

  }

  // DELETE PDF

  async deletePDF(id: number) {

    const { error } =
      await this.supabase.deletePDF(id);

    if (error) {

      alert(error.message);

      return;

    }

    // REMOVE FROM UI

    this.pdfs =
      this.pdfs.filter(pdf => pdf.id !== id);

  }

  // SEARCH FILTER

  filteredPDFs() {

    return this.pdfs.filter(pdf =>

      pdf.subject_name
        ?.toLowerCase()
        .includes(this.searchText.toLowerCase())

      ||

      pdf.chapter_name
        ?.toLowerCase()
        .includes(this.searchText.toLowerCase())

    );

  }

  // SAVE MATHS PROGRESS

  async saveMathsProgress() {

    const progressData = {

      student_name: this.mathsStudentName,

      chapter_name: this.mathsChapterName,

      marks: this.mathsMarks

    };

    const { data, error } =
      await this.supabase
        .saveMathsProgress(progressData);

    if (error) {

      alert(error.message);

      return;

    }

    // INSTANT UI UPDATE

    if (data) {

      this.mathsProgress.unshift(data[0]);

    }

    // RESET

    this.mathsStudentName = '';

    this.mathsChapterName = '';

    this.mathsMarks = 0;

  }

}
