import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { toggle, turnoff, turnon } from './switch.actions';
import { ls } from './switch.reducers';

@Component({
  selector: 'app-switch',
  standalone: false,
  templateUrl: './switch.html',
  styleUrl: './switch.scss'
})
export class Switch {
light$:Observable<ls>;

constructor(private s:Store<{light:ls}>){
  this.light$=s.select('light');
}

turnon(){
  this.s.dispatch(turnon());
}

turnoff(){
  this.s.dispatch(turnoff());
}

toggle(){
  this.s.dispatch(toggle());
}

}
