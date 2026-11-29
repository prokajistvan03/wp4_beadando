export type BookingStatus =
    | 'Pending'
    | 'Confirmed'
    | 'Cancelled'

export interface Bookings {
    id: string;
    guestName: string;
    propertyId: string;
    start: string;
    end: string;
    status: BookingStatus;
    createdAt: string;
    propertyName?: string;
}