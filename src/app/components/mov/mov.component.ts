import { Component } from '@angular/core';
import { MovsService } from '../../serves/movs.service';
import { Imov } from '../../imov';

@Component({
  selector: 'app-mov',
  standalone: true,
  imports: [],
  templateUrl: './mov.component.html',
  styleUrl: './mov.component.css'
})
export class MovComponent {
  constructor(private _MovsService:MovsService){}
movi: Imov[] = [];

  ngOnInit():void
  {
  this._MovsService.getmov().subscribe({
  next: (res) => {
    this.movi=res.results;
  },
  error: (err) => {
    console.log(err);
  }
});

  }
}
