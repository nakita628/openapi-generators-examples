import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health'],
    summary: 'Backend health status',
    description:
      'Return backend status as a boolean. Your application should handle situations when backend for the given chain is unavailable.\n',
    successDescription: 'Return the boolean indicating the health of the backend.',
  })
  .output(v.object({ is_healthy: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthClock = os
  .route({
    method: 'GET',
    path: '/health/clock',
    tags: ['Health'],
    summary: 'Current backend time',
    description:
      'This endpoint provides the current UNIX time. Your application might\nuse this to verify if the client clock is not out of sync.\n',
    successDescription: 'Return the current UNIX time in milliseconds.',
  })
  .output(
    v.object({
      server_time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1603400958947] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
