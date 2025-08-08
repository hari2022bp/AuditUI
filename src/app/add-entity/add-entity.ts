import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-entity',
  standalone: true,
  templateUrl: './add-entity.html',
  styleUrls: ['./add-entity.css'],
  imports: [ReactiveFormsModule, CommonModule]
})
export class AddEntity {
  entityForm: FormGroup;
  isEditMode = false;
  entityId: string | null = null;
  airports: any[] = [];
  entityType: any[] = [];
  
  constructor(private fb: FormBuilder, private route: ActivatedRoute) {
    this.entityForm = this.fb.group({
      entityName: ['', [Validators.required, Validators.minLength(3)]],
      entityType: ['', Validators.required],
      airportName: ['', Validators.required]
    });

    this.entityId = this.route.snapshot.paramMap.get('id');
    if (this.entityId) {
      this.isEditMode = true;
      
    }
  }

  onSubmit(): void {
    if (this.entityForm.valid) {
      const payload = this.entityForm.value;
      if (this.isEditMode) {
        console.log('Updating entity:', payload);
        // update API 
      } else {
        console.log('Adding new entity:', payload);
        // add API 
      }
    }
  }

  onDelete(): void {
    if (this.isEditMode && this.entityId) {
      console.log('Deleting entity with ID:', this.entityId);
      //delete api
    }
  }
}
