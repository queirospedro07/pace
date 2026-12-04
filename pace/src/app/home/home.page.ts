import { Component } from '@angular/core';
import { projects } from '../example-projects';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  readonly projects = projects;
}
