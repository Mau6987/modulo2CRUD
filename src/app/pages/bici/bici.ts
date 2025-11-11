import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-bici',
  imports: [RouterOutlet],
  templateUrl: './bici.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bici {}
