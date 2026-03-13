import { Component } from '@angular/core';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class Course {
  //course
  course =[
    {
      id :1 ,
      title: "cybersecurity",
      description:"secure networks",
      image:"cybersecurity.webp"
    },
    {
    id :2 ,
      title:"frontend",
      description:"frontend in web development",
      image:"front.jpg"
    },
    {
    id :3 ,
      title: "bba",
      description:"bba",
      image:"bba.jpeg"
    }
  ]
}
