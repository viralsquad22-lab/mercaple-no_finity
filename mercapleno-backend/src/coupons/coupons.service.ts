import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CouponsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { code: string; discount_percentage: number; expiration_date: Date }) {
    return this.prisma.coupon.create({
      data: {
        ...data,
        active: true,
      },
    });
  }

  async findAll() {
    return this.prisma.coupon.findMany();
  }

  async findOne(code: string) {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code },
    });
    if (!coupon) throw new NotFoundException('Cupón no encontrado');
    return coupon;
  }

  async validate(code: string) {
    const coupon = await this.findOne(code);
    if (!coupon.active) throw new BadRequestException('El cupón no está activo');
    if (new Date() > coupon.expiration_date) throw new BadRequestException('El cupón ha expirado');
    return coupon;
  }

  async deactivate(id: number) {
    return this.prisma.coupon.update({
      where: { id },
      data: { active: false },
    });
  }
}
