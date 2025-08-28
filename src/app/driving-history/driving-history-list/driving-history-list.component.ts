import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { DrivingHistoryService } from 'src/app/driving-history/services/driving-history.service';
import { DrivingHistoryFormComponent } from '../driving-history-form/driving-history-form.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-driving-history-list',
  templateUrl: './driving-history-list.component.html',
  styleUrls: ['./driving-history-list.component.css']
})
export class DrivingHistoryListComponent implements OnInit {
  displayedColumns: string[] = ['date', 'type', 'driver', 'vehicle', 'actions'];
  dataSource = new MatTableDataSource<any>();
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private historyService: DrivingHistoryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadHistories();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadHistories(): void {
    this.loading = true;
    this.historyService.getAll().subscribe({
      next: (response) => {
        this.dataSource.data = response.data;
        this.loading = false;
      },
      error: (error) => {
        this.snackBar.open('Erreur lors du chargement des historiques', 'Fermer', { duration: 3000 });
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

  filterByDate(date: Date): void {
    if (date) {
      const dateStr = date.toISOString().split('T')[0];
      this.dataSource.filter = dateStr;
    } else {
      this.dataSource.filter = '';
    }
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(DrivingHistoryFormComponent, {
      width: '800px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.loadHistories();
      }
    });
  }

  openEditDialog(history: any): void {
    const dialogRef = this.dialog.open(DrivingHistoryFormComponent, {
      width: '800px',
      data: { mode: 'edit', history }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.loadHistories();
      }
    });
  }

  deleteHistory(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet historique ?')) {
      this.historyService.delete(id).subscribe({
        next: () => {
          this.snackBar.open('Historique supprimé avec succès', 'Fermer', { duration: 3000 });
          this.loadHistories();
        },
        error: (error) => {
          this.snackBar.open('Erreur lors de la suppression', 'Fermer', { duration: 3000 });
        }
      });
    }
  }

  getTypeClass(type: string): string {
    switch (type) {
      case 'mission': return 'mission';
      case 'entretien': return 'entretien';
      case 'incident': return 'incident';
      default: return '';
    }
  }
}