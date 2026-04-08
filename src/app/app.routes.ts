import { ActivatedRoute, Routes } from '@angular/router'
import { ContactListComponent } from './features/contacts/pages/contact-list/contact-list'
import { ContactForm } from './features/contacts/pages/contact-form/contact-form'
import { App } from './app'
import { ContactUpdateComponent } from './features/contacts/pages/contact-update/contact-update'

export const routes: Routes = [
  {
    path: '',
    component: App,
    children: [
      {
        path: 'contacts',
        component: ContactListComponent,
      },
      {
        path: 'add-contact',
        component: ContactForm,
      },
      {
        path: 'contacts/:id',
        component: ContactUpdateComponent,
        canActivate: [],
      },
    ],
  },
]
