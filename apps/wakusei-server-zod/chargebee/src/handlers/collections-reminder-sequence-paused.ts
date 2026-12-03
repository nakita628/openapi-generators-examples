import { os } from '@orpc/server'
import { CollectionsReminderSequencePausedEventSchema } from '../components'

export const postCollectionsReminderSequencePaused = os
  .route({
    method: 'POST',
    path: '/collections_reminder_sequence_paused',
    summary: 'Triggered when a collections reminder sequence is paused.',
    description:
      'Triggered when a collections reminder sequence is paused.\nThe event content includes `collections_reminder_sequence`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(CollectionsReminderSequencePausedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
