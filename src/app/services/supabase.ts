import { Injectable } from '@angular/core';

import {
  createClient,
  SupabaseClient
} from '@supabase/supabase-js';

import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})

export class SupabaseService {

  supabase: SupabaseClient;

  constructor() {

    this.supabase = createClient(
      environment.supabaseUrl,
      environment.supabaseKey
    );

  }

  // =========================
  // STUDENTS
  // =========================

  // GET STUDENTS

  async getStudents() {

    return await this.supabase

      .from('students')

      .select('*')

      .order('id', { ascending: false });

  }

  // ADD STUDENT

  async addStudent(student: any) {

    return await this.supabase

      .from('students')

      .insert([student])

      .select();

  }

  // =========================
  // PDFS
  // =========================

  // SAVE PDF

  async savePDF(data: any) {

    return await this.supabase

      .from('questionpapers')

      .insert([data])

      .select();

  }

  // GET PDFS

  async getPDFs() {

    return await this.supabase

      .from('questionpapers')

      .select('*')

      .order('id', { ascending: false });

  }

  // DELETE PDF

  async deletePDF(id: number) {

    return await this.supabase

      .from('questionpapers')

      .delete()

      .eq('id', id);

  }

  // =========================
  // MATHS PROGRESS
  // =========================

  // SAVE MATHS PROGRESS

  async saveMathsProgress(data: any) {

    return await this.supabase

      .from('maths_progress')

      .insert([data])

      .select();

  }

  // GET MATHS PROGRESS

  async getMathsProgress() {

    return await this.supabase

      .from('maths_progress')

      .select('*')

      .order('id', { ascending: false });

  }

}
