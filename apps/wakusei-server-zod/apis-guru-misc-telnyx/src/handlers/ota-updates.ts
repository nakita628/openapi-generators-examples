import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CompleteOTAUpdateSchema,
  PaginationMetaSchema,
  SimplifiedOTAUpdateSchema,
} from '../components'

export const getOtaUpdates = os
  .route({
    method: 'GET',
    path: '/ota_updates',
    tags: ['OTA updates'],
    summary: 'List OTA updates',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[status]': z
        .enum(['in-progress', 'completed', 'failed'])
        .meta({ examples: ['in-progress'] })
        .exactOptional(),
      'filter[sim_card_id]': z.string().exactOptional(),
      'filter[type]': z
        .literal('sim_card_network_preferences')
        .meta({ examples: ['sim_card_network_preferences'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(SimplifiedOTAUpdateSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOtaUpdatesId = os
  .route({
    method: 'GET',
    path: '/ota_updates/{id}',
    tags: ['OTA updates'],
    summary: 'Get OTA update',
    description: 'This API returns the details of an Over the Air (OTA) update.',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: CompleteOTAUpdateSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
