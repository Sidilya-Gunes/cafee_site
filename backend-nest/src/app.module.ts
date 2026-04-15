import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StrapiModule } from './strapi/strapi.module';
import { MenuModule } from './menu/menu.module';
import { ReservationModule } from './reservation/reservation.module';

@Module({
  imports: [StrapiModule, MenuModule, ReservationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
