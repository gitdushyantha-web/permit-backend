import { Status } from "src/entities/Status.enum";

export class PermitUpdatDTO {
    id: string;
    status: Status;

    constructor(id: string, status: Status) {
        this.id = id;
        this.status = status;
    }
}