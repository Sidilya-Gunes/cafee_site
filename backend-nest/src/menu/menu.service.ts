import { Injectable } from '@nestjs/common';
import { StrapiService } from '../strapi/strapi.service';

@Injectable()
export class MenuService {
  constructor(private readonly strapiService: StrapiService) {}

  async getChefSpecials() {
    return this.strapiService.fetchProducts(true);
  }

  async getAllMenu() {
    return this.strapiService.fetchProducts(false);
  }
}
