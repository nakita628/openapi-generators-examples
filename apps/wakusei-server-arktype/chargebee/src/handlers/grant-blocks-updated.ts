import { os } from '@orpc/server'
import { GrantBlocksUpdatedEventSchema } from '../components'

export const postGrantBlocksUpdated = os
  .route({
    method: 'POST',
    path: '/grant_blocks_updated',
    summary: 'Triggered when one or more grant blocks are updated for a subscription unit.',
    description:
      'Triggered when one or more [grant blocks](/docs/api/grant_blocks) are updated for a subscription unit.\nThe event content includes the updated `grant_blocks`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(GrantBlocksUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
