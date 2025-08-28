import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DriverService } from 'src/app/drivers/services/driver.service';
import { MatDialog } from '@angular/material/dialog';
import { DriverFormComponent } from '../driver-form/driver-form.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-driver-list',
  templateUrl: './driver-list.component.html',
  styleUrls: ['./driver-list.component.css']
})
export class DriverListComponent implements OnInit {
  displayedColumns: string[] = ['nom', 'permis', 'statut', 'vehicules', 'actions'];
  dataSource = new MatTableDataSource<any>();
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private driverService: DriverService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadDrivers();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadDrivers(): void {
    this.loading = true;
    this.driverService.getAllDrivers().subscribe({
      next: (response) => {
        if (response.success) {
          this.dataSource.data = response.data;
        }
        this.loading = false;
      },
      error: (error) => {
        this.snackBar.open('Erreur lors du chargement des conducteurs', 'Fermer', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  addDriver(): void {
    const dialogRef = this.dialog.open(DriverFormComponent, {
      width: '600px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.loadDrivers();
      }
    });
  }

  editDriver(id: number): void {
    const dialogRef = this.dialog.open(DriverFormComponent, {
      width: '600px',
      data: { mode: 'edit', id }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.loadDrivers();
      }
    });
  }

  deleteDriver(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce conducteur ?')) {
      this.driverService.deleteDriver(id).subscribe({
        next: (response) => {
          if (response.success) {
            this.snackBar.open('Conducteur supprimé avec succès', 'Fermer', { duration: 3000 });
            this.loadDrivers();
          }
        },
        error: (error) => {
          this.snackBar.open('Erreur lors de la suppression', 'Fermer', { duration: 3000 });
        }
      });
    }
  }
}