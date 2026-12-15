class EventEntity {
    constructor(title, description, date, capacity) {
        this.title = title
        this.description = description
        this.date = date
        this.capacity = capacity
    }

    validate() {
        if (!this.title || !this.date || this.capacity === undefined || this.capacity === null || this.capacity === '') {
            throw new Error('Faltan datos')
        }
    }
}

export default EventEntity