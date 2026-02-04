import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ColorPickerModule } from '@progress/kendo-angular-inputs';

export interface WardData {
  ward: string;
  wardName: string;
  wardColour: string;
}

export interface WardDialogData {
  wardData: WardData;
  isEdit: boolean;
}

@Component({
  selector: 'app-ward-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ColorPickerModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data.isEdit ? 'Edit Ward' : 'Add Ward' }}</h2>

    <mat-dialog-content>
      <h3 class="section-title">Ward Details</h3>

      <div class="form-row">
        <mat-form-field appearance="outline" class="form-field">
          <mat-label>Ward <span class="required">*</span></mat-label>
          <input matInput [(ngModel)]="data.wardData.ward" placeholder="01">
        </mat-form-field>

        <div class="color-field">
          <label class="color-label">Ward Colour</label>
          <kendo-colorpicker
            [(value)]="data.wardData.wardColour"
            [format]="'hex'"
            [gradientSettings]="{ opacity: false }">
          </kendo-colorpicker>
        </div>
      </div>

      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Ward Name</mat-label>
        <input matInput [(ngModel)]="data.wardData.wardName" placeholder="Enter ward name">
      </mat-form-field>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-flat-button color="primary" (click)="onSave()">
        {{ data.isEdit ? 'Save' : 'Add' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .section-title {
      margin: 0 0 1rem 0;
      font-size: 0.9rem;
      color: #666;
      font-weight: 500;
    }

    .form-row {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
    }

    .form-field {
      flex: 1;
    }

    .color-field {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .color-label {
      font-size: 0.75rem;
      color: rgba(0, 0, 0, 0.6);
      margin-bottom: 0.5rem;
    }

    .full-width {
      width: 100%;
    }

    .required {
      color: #f44336;
    }

    mat-dialog-content {
      min-width: 350px;
      overflow: visible;
    }

    :host ::ng-deep .k-colorpicker {
      width: 100%;
      height: 56px;
    }

    :host ::ng-deep .k-colorpicker .k-input-inner {
      height: 100%;
    }
  `]
})
export class WardDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<WardDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: WardDialogData
  ) {}

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    this.dialogRef.close(this.data.wardData);
  }
}
