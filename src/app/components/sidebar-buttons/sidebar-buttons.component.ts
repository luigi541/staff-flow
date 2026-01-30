import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular/standalone';
import { input } from '@angular/core';

@Component({
  selector: 'app-sidebar-buttons',
  templateUrl: './sidebar-buttons.component.html',
  styleUrls: ['./sidebar-buttons.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class SidebarButtonsComponent implements OnInit {
  label = input<string>('');
  icon = input<string>('');
  route = input<string>('');
  constructor() {}

  ngOnInit() {}
}
