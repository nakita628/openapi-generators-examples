import { os } from '@orpc/server'
import * as v from 'valibot'

export const postTeamsActivities = os
  .route({
    method: 'POST',
    path: '/teams/activities',
    tags: ['teams'],
    summary: 'send update to Microsoft Teams activity',
    description: 'Respond to a Microsoft Teams activity after a workspace command is run',
    successDescription: 'Activity processed successfully',
  })
  .input(
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The ID of the Teams conversation/activity'),
      ),
      success: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Used for styling the card conditionally'),
      ),
      text: v.pipe(v.string(), v.description('The message text to be sent in the Teams card')),
      card_block: v.optional(
        v.pipe(v.object({}), v.description('The card block to be sent in the Teams card')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
