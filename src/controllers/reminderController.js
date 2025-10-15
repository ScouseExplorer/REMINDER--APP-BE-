import { ReminderService } from '../services/remindersService.js';

export const ReminderController = {
    async getAllReminders(req, res) {
        try{
            const reminders = await ReminderService.getAllReminders();
            res.status(200).json(reminders);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch reminders' });

        }
    },

    async getReminderById(req, res) {
        try {
            const reminderId = parseInt(req.params.id);
            const reminder = await ReminderService.getReminderById(reminderId);
            res.status(200).json(reminder);
            
        } catch (error) {
            res.status(500).send({ error: 'Failed to fetch reminder' });
        }
        
        res.send(`Get reminder by ID: ${reminderId}`)
    },

    async createReminder(req, res) {

        try {
            const reminder = ReminderService.createReminder(req.body);
            res.status(200).json(reminder);
        } catch (error) {
            res.status(500).send({ error: 'Failed to create reminder' });
            
        }
    },

    async updateReminder(req, res) {
        try {
            const reminderId = ParseInt(req.params.id);

            const reminder = ReminderService.updateReminder(reminderId, req.body);
            res.status(200).json(reminder); 
            
        } catch (error) {
            res.status(500).send({ error: 'Failed to update reminder' });
            
        }
        
        res.send('Update a reminder')
    },

    async deleteReminder(req, res) {
        try {
            const reminderId = ParseInt(req.params.id);
            const reminder = ReminderService.deleteReminder(reminderId);
            res.status(200).json(reminder);
            
        } catch (error) {
            res.status(500).send({ error: 'Failed to delete reminder' });
            
        }
        
        res.send('Delete a reminder')
    },
}

