import { os } from '@orpc/server'
import {
  ScheduleAccountUpdaterRequestSchema,
  ScheduleAccountUpdaterResultSchema,
} from '../components'

export const postScheduleAccountUpdater = os
  .route({
    method: 'POST',
    path: '/scheduleAccountUpdater',
    tags: ['General'],
    summary: 'Schedule running the Account Updater',
    description:
      'When making the API call, you can submit either the credit card information, or the recurring detail reference and the shopper reference:\n* If the card information is provided, all the sub-fields for `card` are mandatory.\n* If the recurring detail reference is provided, the fields for `shopperReference` and `selectedRecurringDetailReference` are mandatory.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(ScheduleAccountUpdaterRequestSchema)
  .output(ScheduleAccountUpdaterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
