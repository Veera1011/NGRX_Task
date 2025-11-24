import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ls } from '../switch/switch.reducers';


@Component({
  selector: 'app-toggle',
  standalone: false,
  templateUrl: './toggle.html',
  styleUrl: './toggle.scss'
})
export class Toggle {

  light$:Observable<ls>;
  
  constructor(private s:Store<{light:ls}>){
    this.light$=s.select('light');
  }
  
}
