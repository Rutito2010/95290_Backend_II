import {events} from '../models/EventMemory.js'

export const eventsMemoryRepository = {
    getEvents: async () => {
        return await events
      },
      createEvent: async (event) => {
        const id = events[events.length - 1].id + 1
        return await events.push({ ...event, id })
      },
      updateEvent: async (id, event) => {
        return await (events[id] = { ...events[id], ...event })
      },
      deleteEvent: async (id) => {
        return await events.splice(id, 1)
      }
}