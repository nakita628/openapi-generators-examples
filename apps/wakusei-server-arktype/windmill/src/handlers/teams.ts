import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      conversation_id: type('string').describe('The ID of the Teams conversation/activity'),
      'success?': type('boolean').describe('Used for styling the card conditionally'),
      text: type('string').describe('The message text to be sent in the Teams card'),
      'card_block?': type({}).describe('The card block to be sent in the Teams card'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
