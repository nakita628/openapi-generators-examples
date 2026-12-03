import { os } from '@orpc/server'
import { GrantBlocksCreatedEventSchema } from '../components'

export const postGrantBlocksCreated = os
  .route({
    method: 'POST',
    path: '/grant_blocks_created',
    summary: 'Triggered when one or more grant blocks are created for a subscription unit.',
    description:
      'Triggered when one or more [grant blocks](/docs/api/grant_blocks) are created for a subscription unit.\nThe event content includes the created `grant_blocks`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GrantBlocksCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
