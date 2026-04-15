import { Module, Global } from '@nestjs/common';
import { StrapiService } from './strapi.service';
import { HttpModule } from '@nestjs/axios';

@Global()
@Module({
  imports: [HttpModule],
  providers: [StrapiService],
  exports: [StrapiService],
})
export class StrapiModule {}
