import { ChangeDetectionStrategy, Component, type OnInit } from '@angular/core';
import { NavComponent } from "../../../../shared/components/nav/nav.component";

@Component({
  selector: 'app-signin',
  imports: [NavComponent],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SigninComponent implements OnInit {

  ngOnInit(): void { }

}
