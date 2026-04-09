import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async logAction(userId: number | null, action: string, target: string, details?: string) {
    return this.prisma.audit_log.create({
      data: {
        user_id: userId,
        action,
        target,
        details,
      },
    });
  }

  async getLogs() {
    return this.prisma.audit_log.findMany({
      orderBy: {
        timestamp: 'desc',
      },
    });
  }
}
