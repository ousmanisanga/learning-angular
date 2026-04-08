import { Component, signal } from '@angular/core'
import { RouterModule } from '@angular/router'

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [RouterModule],
  template: `<router-outlet></router-outlet>`,
})
export class App {
  title = signal('Angular Signals')

  increment() {
    this.title.set('Angular Signals')
    this.title.update((value) => value + '!')
    console.log(this.title())
  }

  decrement() {
    this.title.update((value) => value.slice(0, -1))
  }
}

const app = new App()
app.increment()
app.decrement()
