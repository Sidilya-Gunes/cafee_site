import { Injectable, BadRequestException } from '@nestjs/common';
import { StrapiService } from '../strapi/strapi.service';

@Injectable()
export class ReservationService {
  constructor(private readonly strapiService: StrapiService) {}

  async makeReservation(reservationData: any) {
    const guests = reservationData.Guests || 1;
    
    // Check capacity
    const isAvailable = await this.strapiService.checkCapacity(guests);
    
    if (!isAvailable) {
      throw new BadRequestException('Not enough capacity for the requested guests.');
    }
    
    // Create reservation
    const result = await this.strapiService.createReservation(reservationData);
    
    // Log for simulation check
    console.log(`Email sent to ${reservationData.FullName || 'user'} for confirmation.`);
    
    return result;
  }
}
