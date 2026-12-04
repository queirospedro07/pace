import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { map } from 'rxjs';

import { projects } from '../example-projects';

@Component({
  selector: 'app-project',
  imports: [AsyncPipe, IonicModule, RouterLink],
  templateUrl: './project.page.html',
})
export class ProjectPage {
  private readonly route = inject(ActivatedRoute);

  readonly project$ = this.route.paramMap.pipe(
    map(params => projects.find(project => project.id === params.get('id'))),
  );
}
