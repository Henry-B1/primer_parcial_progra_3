export class Action {
    id: string;
    description: string;
    createdAt: Date;

    constructor(id: string, description: string) {
        this.id = id;
        this.description = description;
        this.createdAt = new Date();
    }
}