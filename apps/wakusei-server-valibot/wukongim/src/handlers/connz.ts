import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConnzResponseSchema } from '../components'

export const getConnz = os
  .route({
    method: 'GET',
    path: '/connz',
    tags: ['Monitoring'],
    summary: 'Get Connection Information',
    description: 'Get detailed information about connections',
    successDescription: 'Connection information',
  })
  .input(
    v.object({
      sort: v.optional(
        v.optional(v.picklist(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes']), 'in_msgs'),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      uid: v.optional(v.string()),
      node_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(ConnzResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
