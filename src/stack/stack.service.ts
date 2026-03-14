import { Injectable, NotFoundException } from '@nestjs/common';
import { StackRepository } from './repositories/stack.repository';
import { Action } from './models/action.model';

@Injectable()
export class StackService {
  constructor(private readonly stackRepository: StackRepository) {}

  addAction(description: string): Action {
    const id = Date.now().toString();
    const newAction = new Action(id, description);
    this.stackRepository.push(newAction);
    return newAction;
  }

  undoAction(): Action {
    const action = this.stackRepository.pop();
    if (!action) {
      throw new NotFoundException('La pila está vacía');
    }
    return action;
  }

  getLastAction(): Action {
    const action = this.stackRepository.peek();
    if (!action) {
      throw new NotFoundException('La pila está vacía');
    }
    return action;
  }

  getAllActions(): Action[] {
    return this.stackRepository.getAll();
  }
}