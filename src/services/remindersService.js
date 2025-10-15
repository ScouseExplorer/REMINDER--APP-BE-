import { ReminderModel } from '../models/reminderModel.js';

export const ReminderService = {
    async getAllReminders(){
        return ReminderModel.getAllReminders();
    },

    async getReminderById(reminderId){
        const reminder = await ReminderModel.findById(reminderId);
        if (!reminder) {
            throw new Error('Reminder not found');
        }
        return reminder;
    },

    async createReminder(reminder){
        return {};
    },

    async updateReminder(reminderId, reminder){
        return {};
    },

    async deleteReminder(reminderId){
        return {};
    }
}

