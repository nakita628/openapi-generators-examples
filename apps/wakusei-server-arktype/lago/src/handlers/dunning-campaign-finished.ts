import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'dunning_campaign.finished'",
      object_type: "'dunning_campaign'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      dunning_campaign: DunningCampaignFinishedObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
