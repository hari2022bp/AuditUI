import { Component } from '@angular/core';
import {RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Leftsidebar } from './leftsidebar/leftsidebar';
import { AddEntity } from "./add-entity/add-entity";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Leftsidebar, AddEntity],
  
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'AuditUi';
}

