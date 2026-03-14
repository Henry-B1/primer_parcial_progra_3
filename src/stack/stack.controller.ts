import { Controller, Post, Get, Delete, Body, HttpCode } from '@nestjs/common';
import { StackService } from './stack.service';
import { Action } from './models/action.model';

@Controller('stack')
export class StackController {
  constructor(private readonly stackService: StackService) {}

  @Post('push')
  @HttpCode(201)
  pushAction(@Body('description') description: string): Action {
    return this.stackService.addAction(description);
  }

  @Get('peek')
  @HttpCode(200)
  peekAction(): Action {
    return this.stackService.getLastAction();
  }

  @Delete('pop')
  @HttpCode(200)
  popAction(): Action {
    return this.stackService.undoAction();
  }

  @Get('all')
  @HttpCode(200)
  getAllActions(): Action[] {
    return this.stackService.getAllActions();
  }
}