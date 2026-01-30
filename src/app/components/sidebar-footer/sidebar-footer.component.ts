import { Component, OnInit } from '@angular/core';
import {
  IonToolbar,
  IonButton,
  IonIcon,
  IonLabel,
  IonFooter,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { exitOutline } from 'ionicons/icons';

@Component({
  selector: 'app-sidebar-footer',
  templateUrl: './sidebar-footer.component.html',
  styleUrls: ['./sidebar-footer.component.scss'],
  imports: [IonFooter, IonButton, IonIcon, IonToolbar],
})
export class SidebarFooterComponent implements OnInit {
  constructor() {
    addIcons({ exitOutline });
  }

  ngOnInit() {}
}
