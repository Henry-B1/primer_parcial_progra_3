import { Injectable } from '@nestjs/common';
import { Action } from '../models/action.model';

class Node {
    value: Action;
    next: Node | null; 
    constructor(value: Action) {
        this.value = value;
        this.next = null;
    }
}

export class StackRepository {
    private top: Node | null = null; 
    push(action: Action): void {
        const newNode = new Node(action);
        
        newNode.next = this.top; 
        
        this.top = newNode; 
    }

    pop(): Action | null {
        if (!this.top) {
            return null;
        }
        
        const action = this.top.value; 
        this.top = this.top.next;
        
        return action;
    }
    peek(): Action | null {
        if (!this.top) {
            return null;
        }
        return this.top.value;
    }

    getAll(): Action[] {
        const actions: Action[] = [];
        let current = this.top;
        
        while (current) {
            actions.push(current.value);
            current = current.next;
        }
        return actions;
    }
}