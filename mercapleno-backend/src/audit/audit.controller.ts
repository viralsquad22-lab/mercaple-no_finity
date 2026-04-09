import { Controller, Get } from '@nestjs/common';
import { AuditService } from './audit.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Auditoría')
@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get('logs')
  @ApiOperation({ summary: 'Listar todos los logs de auditoría' })
  async getLogs() {
    return this.auditService.getLogs();
  }
}
