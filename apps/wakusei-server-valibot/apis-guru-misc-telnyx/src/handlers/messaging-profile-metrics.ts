import { os } from '@orpc/server'
import * as v from 'valibot'
import { MessagingProfileHighLevelMetricsSchema, PaginationMetaSchema } from '../components'

export const getMessagingProfileMetrics = os
  .route({
    method: 'GET',
    path: '/messaging_profile_metrics',
    tags: ['Messaging Profiles'],
    summary: 'List messaging profile metrics',
    successDescription: 'Successful response with a list of messaging profile metrics.',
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
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      time_frame: v.optional(v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h')),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(MessagingProfileHighLevelMetricsSchema),
        meta: PaginationMetaSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
