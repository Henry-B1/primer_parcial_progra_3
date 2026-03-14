import { Module } from '@nestjs/common';
import { StackService } from './stack.service';
import { StackController } from './stack.controller';
import { StackRepository } from './repositories/stack.repository';

@Module({
  controllers: [StackController],
  providers: [StackService, StackRepository], 
})
export class StackModule {}