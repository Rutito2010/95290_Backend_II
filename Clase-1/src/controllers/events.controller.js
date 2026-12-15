import { EventsService } from '../services/events.service.js'
import { eventsRepository } from '../repositories/events.repository.js'

const eventsService = new EventsService(eventsRepository)

export const eventsController = {
    getEvents: async (req, res) => {
        try {
            const events = await eventsService.getEvents()
            res.status(200).json(events)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    },
    createEvent: async (req, res) => {
        try {
            const newEvent = await eventsService.createEvent(req.body)
            res.status(201).json(newEvent)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
}

export default eventsController