import { os } from '@orpc/server'
import * as z from 'zod'
import { WhatsAppUsageAggregationsResponseContainerSchema } from '../components'

export const getWhatsappUsageAggregations = os
  .route({
    method: 'GET',
    path: '/whatsapp_usage_aggregations',
    tags: ['WhatsApp Usage Aggregations'],
    description:
      'Generate and fetch WhatsApp usage aggregations synchronously. This endpoint will both generate and fetch the WhatsApp aggregations over a specified time period. ',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
    }),
  )
  .output(WhatsAppUsageAggregationsResponseContainerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
