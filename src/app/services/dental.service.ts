import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DentalService {

  constructor() {
    this.initSeedData();
  }

  private initSeedData() {
    const existing = localStorage.getItem('appointments');
    if (!existing || JSON.parse(existing).length === 0) {
      const seed = [
        { _id: '1', patientName: 'Riya Patil', email: 'rahul@test.com', service: 'Root Canal', date: '12/05/2026', status: 'Pending' },
        { _id: '2', patientName: 'Priya Joshi', email: 'priya@test.com', service: 'Cleaning', date: '13/05/2026', status: 'Confirmed' }
      ];
      localStorage.setItem('appointments', JSON.stringify(seed));
    }
    if (!localStorage.getItem('dentists')) localStorage.setItem('dentists', JSON.stringify([{}, {}, {}, {}, {}]));
    if (!localStorage.getItem('payments')) localStorage.setItem('payments', JSON.stringify([{}, {}, {}, {}]));
    if (!localStorage.getItem('feedbacks')) localStorage.setItem('feedbacks', JSON.stringify([]));
    if (!localStorage.getItem('enquiries')) localStorage.setItem('enquiries', JSON.stringify([]));
  }

  // Appointment
  getAppointments(): Observable<any[]> { return of(JSON.parse(localStorage.getItem('appointments') || '[]')); }
  bookAppointment(data: any): Observable<any> {
    const list = JSON.parse(localStorage.getItem('appointments') || '[]');
    const newItem = { ...data, _id: Date.now().toString(), status: 'Booked' };
    list.unshift(newItem);
    localStorage.setItem('appointments', JSON.stringify(list));
    return of(newItem);
  }
  cancelAppointment(id: string): Observable<any> {
    const list = JSON.parse(localStorage.getItem('appointments') || '[]');
    const updated = list.map((item: any) => item._id === id ? { ...item, status: 'Cancelled' } : item);
    localStorage.setItem('appointments', JSON.stringify(updated));
    return of({ success: true });
  }

  // Dentist - HA 2 FUNCTION NASLYAMULE ERROR YET HOTA
  getDentists(): Observable<any[]> { return of(JSON.parse(localStorage.getItem('dentists') || '[]')); }
  addDentist(data: any): Observable<any> {
    const list = JSON.parse(localStorage.getItem('dentists') || '[]');
    const newItem = { ...data, _id: Date.now().toString() };
    list.push(newItem);
    localStorage.setItem('dentists', JSON.stringify(list));
    return of(newItem);
  }
  deleteDentist(id: string): Observable<any> {
    const list = JSON.parse(localStorage.getItem('dentists') || '[]');
    const filtered = list.filter((d: any) => d._id !== id);
    localStorage.setItem('dentists', JSON.stringify(filtered));
    return of({ success: true });
  }

  // Feedback - HA PAN NASLYAMULE ERROR YET HOTA
  getFeedbacks(): Observable<any[]> { return of(JSON.parse(localStorage.getItem('feedbacks') || '[]')); }
  addFeedback(data: any): Observable<any> {
    const list = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    const newItem = { ...data, _id: Date.now().toString() };
    list.unshift(newItem);
    localStorage.setItem('feedbacks', JSON.stringify(list));
    return of(newItem);
  }

  // Payment & Enquiry
  getPayments(): Observable<any[]> { return of(JSON.parse(localStorage.getItem('payments') || '[]')); }
  addPayment(data: any): Observable<any> {
    const list = JSON.parse(localStorage.getItem('payments') || '[]');
    const newItem = { ...data, _id: Date.now().toString() };
    list.unshift(newItem);
    localStorage.setItem('payments', JSON.stringify(list));
    return of(newItem);
  }
  getEnquiries(): Observable<any[]> { return of(JSON.parse(localStorage.getItem('enquiries') || '[]')); }
  addEnquiry(data: any): Observable<any> {
    const list = JSON.parse(localStorage.getItem('enquiries') || '[]');
    const newItem = { ...data, _id: Date.now().toString() };
    list.unshift(newItem);
    localStorage.setItem('enquiries', JSON.stringify(list));
    return of(newItem);
  }
}