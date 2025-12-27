import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { WatchlistComponent } from './stock/watchlist/watchlist.component';
import { PortfolioComponent } from './stock/portfolio/portfolio.component';
import { ViewBalanceComponent } from './fund/view-balance/view-balance.component';
import { ViewStockComponent } from './stock/view-stock/view-stock.component';
import { ErrorPageComponent } from './common/error-page/error-page.component';
import { ProfileComponent } from './auth/profile/profile.component';
import { AddFundComponent } from './fund/add-fund/add-fund.component';
import { WithdrawFundComponent } from './fund/withdraw-fund/withdraw-fund.component';
import { RegisterComponent } from './auth/register/register.component';
import { EditProfileComponent } from './auth/profile/edit-profile/edit-profile.component';
import { SuccessPopupComponent } from './common/success-popup/success-popup.component';

export const routes: Routes = [
    {
        path: "",
        component:LoginComponent
    },
    {
        path: "register",
        component: RegisterComponent
    },
    {
        path: "watchlist",
        component: WatchlistComponent
    },
    {
        path: "portfolio",
        component: PortfolioComponent
    },
    {
        path: "view-balance",
        component: ViewBalanceComponent
    },
    {
        path: "view-stock",
        component: ViewStockComponent
    },
    {
        path: "error-page",
        component: ErrorPageComponent
    },
    {
        path: "success",
        component: SuccessPopupComponent,
    },
    {
        path: "profile",
        component: ProfileComponent,
    },
    {
        path: "edit-profile",
        component: EditProfileComponent,
    },
    {
        path: "add-fund",
        component: AddFundComponent,
    },
    {
        path: "withdraw-fund",
        component: WithdrawFundComponent
    }
];
