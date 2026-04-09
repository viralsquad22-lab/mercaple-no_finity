import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getSummary() {
    const totalSales = await this.prisma.venta.aggregate({
      _sum: {
        total: true,
      },
    });

    const salesCount = await this.prisma.venta.count();

    const lowStockProducts = await this.prisma.stock_actual.count({
      where: {
        stock: {
          lt: 10,
        },
      },
    });

    const topProducts = await this.prisma.venta_productos.groupBy({
      by: ['id_productos'],
      _sum: {
        cantidad: true,
      },
      orderBy: {
        _sum: {
          cantidad: 'desc',
        },
      },
      take: 5,
    });

    return {
      revenue: totalSales._sum.total || 0,
      salesCount,
      lowStockProducts,
      topProducts,
    };
  }
}
