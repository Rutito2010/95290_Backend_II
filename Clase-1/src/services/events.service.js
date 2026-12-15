import EventEntity from '../entity/eventEntity.js'
export class EventsService {
    constructor(eventsRepository) {
        this.eventsRepository = eventsRepository
    }
    async getEvents() {
        return await this.eventsRepository.getEvents()
    }

    async createEvent(event) {
        if (!event.title || !event.date || event.capacity === undefined || event.capacity === null || event.capacity === '') {
            throw new Error('Faltan datos')
        }
        if (typeof event.capacity !== 'number' || event.capacity < 1) {
            throw new Error('La capacidad tiene que ser un número y al menos 1')
        }
        if (typeof event.title !== 'string' || event.title.length < 3) {
            throw new Error('El título tiene que ser una cadena de al menos 3 caracteres')
        }
        if (typeof event.date !== 'string' || !isValidDate(event.date)) {
            throw new Error('La fecha tiene que ser una cadena de fecha válida')
        }

        const cupo = Number(event.capacity)
        if (!Number.isInteger(cupo) || cupo < 1) {
          throw new Error('El cupo tiene que ser al menos 1')
        }

        const newEvent = new EventEntity(event.title, event.description, event.date, event.capacity)
        newEvent.validate()

     

        return await this.eventsRepository.createEvent(newEvent.toJSON())
    }
}

