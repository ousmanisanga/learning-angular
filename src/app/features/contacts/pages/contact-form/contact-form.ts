import { Component } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { ContactService } from '../../../../core/services/contact'
import { Router } from '@angular/router'

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
  contact = {
    name: '',
    email: '',
    phone: '',
  }

  constructor(
    private contactService: ContactService,
    private router: Router,
  ) {}

  addContact(): void {
    this.contactService.addContact(this.contact).subscribe(() => {
      this.contact = {
        name: '',
        email: '',
        phone: '',
      }
      console.log('Contact added successfully!')
      alert('Contact added successfully!')
      this.router.navigate(['/contacts'])
    })
  }
}
