import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAlertsResponseSchema } from '../components'

export const getAlertsResourceArn = os
  .route({
    method: 'GET',
    path: '/alerts#resourceArn',
    description:
      'Lists the alerts that are associated with a MediaTailor channel assembly resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
      resourceArn: v.string(),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
