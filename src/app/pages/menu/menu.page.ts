import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonItem,
  IonSplitPane,
  IonRouterOutlet,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonMenu,
  IonList,
  IonLabel,
  IonIcon,
  IonMenuToggle,
} from '@ionic/angular/standalone';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { homeOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { SidebarButtonsComponent } from 'src/app/components/sidebar-buttons/sidebar-buttons.component';
import { SidebarFooterComponent } from 'src/app/components/sidebar-footer/sidebar-footer.component';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  imports: [
    IonRouterOutlet,
    IonSplitPane,
    IonContent,
    CommonModule,
    FormsModule,
    IonMenu,
    IonList,
    IonMenuToggle,
    IonMenuToggle,
    SidebarButtonsComponent,
    SidebarFooterComponent,
  ],
})
export class MenuPage implements OnInit {
  constructor() {
    addIcons({ homeOutline });
  }

  ngOnInit() {}
}
