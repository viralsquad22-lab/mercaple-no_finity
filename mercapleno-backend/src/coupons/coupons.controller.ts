import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { CouponsService } from './coupons.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Cupones')
@Controller('coupons')
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo cupón' })
  async create(@Body() data: { code: string; discount_percentage: number; expiration_date: string }) {
    return this.couponsService.create({
      ...data,
      expiration_date: new Date(data.expiration_date),
    });
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los cupones' })
  async findAll() {
    return this.couponsService.findAll();
  }

  @Get('validate/:code')
  @ApiOperation({ summary: 'Validar un cupón por su código' })
  async validate(@Param('code') code: string) {
    return this.couponsService.validate(code);
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Desactivar un cupón' })
  async deactivate(@Param('id') id: string) {
    return this.couponsService.deactivate(+id);
  }
}
