import { Route } from "@angular/router";



export const AUTH_ROUTES: Route[] = [
    {
        path: "",
        pathMatch: 'full',
        redirectTo: "signin",
    },
    {
        path: "signin",
        loadComponent: () => 
            import("./pages/signin/signin.component").then(c => c.SigninComponent)
    }
];