import { Component, computed, OnInit, signal } from '@angular/core'
import { Contact } from '../../models/contact'
import { ContactService } from '../../../../core/services/contact'

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.scss',
})
export class ContactListComponent implements OnInit {
  contacts = signal<Contact[]>([])
  value = signal<number>(0)

  computedValue = computed<number>(() => (this.value() * 2) / 4)

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContacts()
  }

  loadContacts(): void {
    this.contactService.getContacts().subscribe((data) => {
      this.contacts.set(data)
    })
  }

  deleteContact(id: number): void {
    this.contactService.deleteContact(id).subscribe(() => {
      this.loadContacts()
    })
  }
}
