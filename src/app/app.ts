import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WardDialogComponent, WardData } from './ward-dialog/ward-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Ward Management');

  // List of wards
  wards: WardData[] = [
    { ward: '01', wardName: 'Emergency', wardColour: '#f44336' },
    { ward: '02', wardName: 'ICU', wardColour: '#2196f3' },
    { ward: '03', wardName: 'Pediatrics', wardColour: '#4caf50' }
  ];

  constructor(private dialog: MatDialog) {}

  // Open dialog for new ward
  openNewWardDialog(): void {
    const dialogRef = this.dialog.open(WardDialogComponent, {
      width: '450px',
      data: {
        wardData: {
          ward: String(this.wards.length + 1).padStart(2, '0'),
          wardName: '',
          wardColour: '#ffeb3b'
        },
        isEdit: false
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.wards.push(result);
      }
    });
  }

  // Open dialog to edit existing ward
  openEditWardDialog(index: number): void {
    const dialogRef = this.dialog.open(WardDialogComponent, {
      width: '450px',
      data: {
        wardData: { ...this.wards[index] },
        isEdit: true
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.wards[index] = result;
      }
    });
  }

  // Delete ward
  deleteWard(index: number): void {
    this.wards.splice(index, 1);
  }
}
