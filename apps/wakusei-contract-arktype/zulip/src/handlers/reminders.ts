import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReminders = os.getReminders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReminders = os.postReminders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRemindersReminderId = os.deleteRemindersReminderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
