import { os } from '@orpc/server'
import { CollectionsReminderSequenceResumedEventSchema } from '../components'

export const postCollectionsReminderSequenceResumed = os
  .route({
    method: 'POST',
    path: '/collections_reminder_sequence_resumed',
    summary: 'Triggered when a collections reminder sequence is resumed.',
    description:
      'Triggered when a collections reminder sequence is resumed.\nThe event content includes `collections_reminder_sequence`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsReminderSequenceResumedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
