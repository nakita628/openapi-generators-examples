import { os } from '@orpc/server'
import { CollectionsReminderSequenceCompletedEventSchema } from '../components'

export const postCollectionsReminderSequenceCompleted = os
  .route({
    method: 'POST',
    path: '/collections_reminder_sequence_completed',
    summary: 'Triggered when a collections reminder sequence is completed.',
    description:
      'Triggered when a collections reminder sequence is completed.\nThe event content includes `collections_reminder_sequence`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsReminderSequenceCompletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
