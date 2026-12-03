import { os } from '@orpc/server'
import { CollectionsReminderSequenceCreatedEventSchema } from '../components'

export const postCollectionsReminderSequenceCreated = os
  .route({
    method: 'POST',
    path: '/collections_reminder_sequence_created',
    summary: 'Triggered when a collections reminder sequence is created.',
    description:
      'Triggered when a collections reminder sequence is created.\nThe event content includes `collections_reminder_sequence`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsReminderSequenceCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
