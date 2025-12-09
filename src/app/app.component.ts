import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';

@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './app.component.html',
styleUrls: ['./app.component.css']
})
export class App {
title = signal('Welcome to Student Registration App');

studentName = signal('');
studentEmail = signal('');
studentCourse = signal('');
studentUsername = signal('');
studentPassword = signal('');

registeredStudents: any[] = [];

constructor(private firestore: Firestore) {
const studentsCollection = collection(this.firestore, 'registeredStudents');
collectionData(studentsCollection, { idField: 'id' })
.subscribe(data => {
this.registeredStudents = data; // Assign to array so Angular detects changes
});
}

addStudent() {
const studentUsername = this.studentUsername();
const studentPassword = this.studentPassword();
const studentName = this.studentName();
const studentCourse = this.studentCourse();
const studentEmail = this.studentEmail();
if (studentUsername && studentPassword) {
const studentsCollection = collection(this.firestore, 'registeredStudents');
addDoc(studentsCollection, { username: studentUsername, password: studentPassword,
name: studentName, course: studentCourse, email: studentEmail });
this.studentUsername.set('');
this.studentPassword.set('');
this.studentName.set('');
this.studentCourse.set('');
this.studentEmail.set('');
}
}

deleteStudent(id: string) {
const studentDoc = doc(this.firestore, `registeredStudents/${id}`);
deleteDoc(studentDoc);
}

updateStudent(id: string, newUserName: string, newPassword: string, newName: string, newCourse: string, newEmail: string) {
const studentDoc = doc(this.firestore, `students/${id}`);
updateDoc(studentDoc, { username: newUserName, password: newPassword, name: newName, course: newCourse, email: newEmail });
}
}
