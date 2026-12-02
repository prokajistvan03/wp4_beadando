import { Bookings } from './bookings.model';

export interface OverviewTodayStats {
    booked: number;
    checkIns: number;
    checkOuts: number;
}

export interface UpcomingCheckIn {
    imageUrl: string;
    guestName: string;
    propertyName: string;
    date: string;
}
export type RecentBooking = Bookings;

export interface PropertyOverview {
    today: OverviewTodayStats;
    recentBookings: RecentBooking[];
    upcomingCheckIns: UpcomingCheckIn[];
}