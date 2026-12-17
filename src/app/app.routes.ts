import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './components/home/home';

export const routes: Routes = [
    { path: '', component: Home }, // Página principal (Dashboard)
    { path: 'login', component: Login },
    // Implementación de Lazy Loading para las páginas de gestión
    {
        path: 'usuarios',
        loadComponent: () => import('./pages/usuarios/usuarios').then(m =>
            m.Usuarios)
    },
    {
        path: 'categorias',
        loadComponent: () =>
            import('./pages/categorias/categorias').then(m =>
                m.Categorias)
    },
    {
        path: 'productos',
        loadComponent: () => import('./pages/productos/productos').then(m =>
            m.Productos)
    },
    { path: '**', redirectTo: '' } // Comodín para rutas no encontradas
];