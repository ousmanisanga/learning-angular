import { Router, ActivatedRoute } from '@angular/router'
import { ContactService } from '../../../../core/services/contact'
import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core'
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-contact-update',
  templateUrl: './contact-update.html',
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactUpdateComponent implements OnInit {
  contactId = signal<number>(0)

  contactForm = {
    name: '',
    email: '',
    phone: '',
  }

  constructor(
    private contactService: ContactService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    // Récupérer l'ID depuis les paramètres de route
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'))
      this.contactId.set(id)
      this.onloadContact()
    })
  }

  onloadContact(): void {
    this.contactService.getContact(this.contactId()).subscribe((data) => {
      this.contactForm = {
        name: data.name,
        email: data.email,
        phone: data.phone,
      }
    })
  }

  updateContactById(): void {
    this.contactService.updateContact(this.contactId(), this.contactForm).subscribe(() => {
      console.log('Contact updated successfully!')
      alert('Contact updated successfully!')
      this.router.navigate(['/contacts'])
    })
  }
}
