import { Component, input, inject, signal } from '@angular/core';
import { TrainService } from '../../services/train.service';
import { map } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import {
  TrainDetailTab,
  TrainInfoDashboard,
} from '../../components/train/train-info-dashboard/train-info-dashboard';
import { SchedulesList } from '../../components/train/schedules-list/schedules-list';
import { CoachesList } from '../../components/train/coaches-list/coaches-list';

@Component({
  imports: [TrainInfoDashboard, SchedulesList, CoachesList],
  selector: 'app-train-page',
  styleUrl: './train-page.scss',
  templateUrl: './train-page.html',
})
export class TrainPage {
  private readonly trainService = inject(TrainService);

  public readonly skeletonItems = [1, 2, 3];

  public id = input.required<number, string | number>({
    transform: (val) => Number(val),
  });

  public trainResource = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.trainService.getTrainById(id).pipe(map((res) => res.data)),
  });

  public listDetailsState = signal<TrainDetailTab>('schedules');
}
