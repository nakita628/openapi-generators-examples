import { os } from '@orpc/server'
import { AddUsagesReminderEventSchema } from '../components'

export const postAddUsagesReminder = os
  .route({
    method: 'POST',
    path: '/add_usages_reminder',
    summary: 'Triggered on one day before term end of every month.',
    description: 'Triggered on one day before term end of every month.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(AddUsagesReminderEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
