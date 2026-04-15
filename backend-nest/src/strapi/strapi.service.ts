import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class StrapiService {
  private strapiUrl = process.env.STRAPI_URL || 'http://127.0.0.1:1337';
  private apiToken = process.env.STRAPI_API_TOKEN || '';

  constructor(private readonly httpService: HttpService) {}

  async fetchProducts(isChefSpecial: boolean = false) {
    try {
      const filter = isChefSpecial ? '?filters[isChefSpecial][$eq]=true&populate=*' : '?populate=*';
      const response = await lastValueFrom(
        this.httpService.get(`${this.strapiUrl}/api/products${filter}`, {
          headers: this.apiToken ? { Authorization: `Bearer ${this.apiToken}` } : undefined,
        }),
      );
      return response.data;
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      throw new InternalServerErrorException('Error fetching products from Strapi');
    }
  }

  async checkCapacity(guests: number): Promise<boolean> {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.strapiUrl}/api/restaurant-info`, {
          headers: this.apiToken ? { Authorization: `Bearer ${this.apiToken}` } : undefined,
        }),
      );
      const restaurant = response.data?.data;
      if (!restaurant) return true; 
      
      const attrs = restaurant.attributes || restaurant;
      const capacity = attrs.Capacity || 0;

      // In a real app we would check current active reservations vs capacity, 
      // but for this example, ensure the single group 'guests' doesn't exceed 'capacity'.
      return typeof capacity === 'number' && guests <= capacity; 
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      return false; 
    }
  }

  async createReservation(data: any) {
    try {
      const requestData = { data };
      const response = await lastValueFrom(
        this.httpService.post(`${this.strapiUrl}/api/reservations`, requestData, {
          headers: this.apiToken ? { Authorization: `Bearer ${this.apiToken}` } : undefined,
        }),
      );
      return response.data;
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      throw new InternalServerErrorException('Error creating reservation in Strapi');
    }
  }
}
