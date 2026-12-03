import { os } from '@orpc/server'
import { InvoiceRemindersSchema } from '../components'

export const getInvoiceRemindersSettings = os
  .route({
    method: 'GET',
    path: '/InvoiceReminders/Settings',
    tags: ['Accounting'],
    summary: 'Retrieves invoice reminder settings',
    successDescription: 'Success - return response of Invoice Reminders',
  })
  .output(InvoiceRemindersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
