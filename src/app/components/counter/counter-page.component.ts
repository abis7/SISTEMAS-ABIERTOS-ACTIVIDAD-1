import { Component } from "@angular/core";

@Component({
    template: ` 
        <h1>{{counter}}</h1>
        <h2>Counter Component</h2>
        <button (click)="counter = counter + 1" [disabled]="counter === 0">+1</button>
        <button (click)="counter = counter - 1" [disabled]="counter === 0">-1</button>
        <button (click)="counter = 10">Reinicia</button>
        `

})


export class CounterPageComponent {
counter = 10;


}