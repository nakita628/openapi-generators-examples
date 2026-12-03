import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('dunning_campaign.finished'),
      object_type: v.literal('dunning_campaign'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      dunning_campaign: DunningCampaignFinishedObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
