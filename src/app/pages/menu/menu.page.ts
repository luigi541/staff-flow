import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonSplitPane,
  IonRouterOutlet,
  IonContent,
  IonHeader,
  IonMenu,
  IonList,
  IonMenuToggle,
} from '@ionic/angular/standalone';
import {
  homeOutline,
  fileTrayStackedOutline,
  peopleOutline,
} from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { SidebarButtonsComponent } from 'src/app/components/sidebar-buttons/sidebar-buttons.component';
import { SidebarFooterComponent } from 'src/app/components/sidebar-footer/sidebar-footer.component';
import { AvatarComponent } from 'src/app/components/avatar/avatar.component';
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
    IonHeader,
    AvatarComponent,
  ],
})
export class MenuPage {
  constructor() {
    addIcons({ homeOutline, fileTrayStackedOutline, peopleOutline });
  }
}
