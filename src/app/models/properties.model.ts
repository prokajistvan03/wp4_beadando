export interface RoomPrices {
  Standard: number;
  Superior: number;
  Family: number;
}

export interface Properties {
  id: string;
  imageUrl: string;
  name: string;
  location: string;
  category: string;
  description: string;
  address: string;
  roomPrices: RoomPrices;
}
