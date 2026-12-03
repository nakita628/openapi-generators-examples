import { os } from '@orpc/server'
import * as z from 'zod'
import { DunningCampaignFinishedObjectSchema } from '../components'

export const postDunningCampaignFinished = os
  .route({
    method: 'POST',
    path: '/dunning_campaign_finished',
    summary: 'The dunning campaign has been completed for a customer',
    description: 'The dunning campaign has been completed for a customer',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('dunning_campaign.finished'),
      object_type: z.literal('dunning_campaign'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      dunning_campaign: DunningCampaignFinishedObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
