import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  public readonly menuSelect = output<string>();

  public onSelect(menu: string): void {
    this.menuSelect.emit(menu);
  }
}
