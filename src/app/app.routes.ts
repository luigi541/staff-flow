import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'menu/home',
    pathMatch: 'full',
  },
  {
    path: 'menu',
    loadComponent: () =>
      import('./pages/menu/menu.page').then((m) => m.MenuPage),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'requests',
        loadComponent: () =>
          import('./pages/my-requests/my-requests.page').then(
            (m) => m.MyRequestsPage,
          ),
      },
      {
        path: 'employees',
        loadComponent: () =>
          import('./pages/employees/employees.page').then(
            (m) => m.EmployeesPage,
          ),
      },
    ],
  },
  {
    path: 'employees',
    loadComponent: () =>
      import('./pages/employees/employees.page').then((m) => m.EmployeesPage),
  },
];
