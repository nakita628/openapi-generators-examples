import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[status]': v.optional(
        v.pipe(
          v.picklist(['in-progress', 'completed', 'failed']),
          v.metadata({ examples: ['in-progress'] }),
        ),
      ),
      'filter[sim_card_id]': v.optional(v.string()),
      'filter[type]': v.optional(
        v.pipe(
          v.literal('sim_card_network_preferences'),
          v.metadata({ examples: ['sim_card_network_preferences'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(SimplifiedOTAUpdateSchema), meta: PaginationMetaSchema })),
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CompleteOTAUpdateSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
