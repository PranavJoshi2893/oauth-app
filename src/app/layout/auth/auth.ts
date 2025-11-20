import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet, RouterLink, MatButtonModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {

}
