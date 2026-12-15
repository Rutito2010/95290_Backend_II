import { EventModel } from '../models/Event.js'

export const eventsRepository = {
  getEvents: async () => {
    return await EventModel.find()
  },
  createEvent: async (event) => {
    return await EventModel.create(event)
  },
  updateEvent: async (id, event) => {
    return await EventModel.findByIdAndUpdate(id, event)
  },
  deleteEvent: async (id) => {
    return await EventModel.findByIdAndDelete(id)
  }
}