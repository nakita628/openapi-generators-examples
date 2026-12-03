import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSchema, ResponseSchema, UspsCampaignIdSchema } from '../components'

export const getInformedDeliveryCampaigns = os
  .route({
    method: 'GET',
    path: '/informed_delivery_campaigns',
    tags: ['Informed Delivery Campaign'],
    summary: 'List',
    description: 'List Informed Delivery campaigns',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` Informed Delivery campaigns. Each entry in the array is a separate campaign. The previous and next page of campaigns can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more campaigns are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z
          .array(ResponseSchema)
          .meta({ description: 'list of Informed Delivery campaigns' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInformedDeliveryCampaigns = os
  .route({
    method: 'POST',
    path: '/informed_delivery_campaigns',
    tags: ['Informed Delivery Campaign'],
    summary: 'Create',
    description: 'Creates a new Informed Delivery campaign',
    successDescription: 'Creative created successfully',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInformedDeliveryCampaignsUspsCampaignId = os
  .route({
    method: 'GET',
    path: '/informed_delivery_campaigns/{usps_campaign_id}',
    tags: ['Informed Delivery Campaign'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing Informed Delivery campaign. You need only supply the `usps_campaign_id` returned in the campaign creation request.',
    successDescription: 'Returns a informed delivery campaign object',
  })
  .input(z.object({ usps_campaign_id: UspsCampaignIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchInformedDeliveryCampaignsUspsCampaignId = os
  .route({
    method: 'PATCH',
    path: '/informed_delivery_campaigns/{usps_campaign_id}',
    tags: ['Informed Delivery Campaign'],
    summary: 'Update',
    description:
      'Update the details of an existing Informed Delivery campaign.<br> **NOTE:** you can only update a campaign in the `pending_approval` status.',
    successDescription: 'Returns an Informed Delivery campaign object',
  })
  .input(z.object({ usps_campaign_id: UspsCampaignIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
