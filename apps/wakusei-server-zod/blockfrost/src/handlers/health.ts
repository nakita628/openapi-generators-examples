import { os } from '@orpc/server'
import * as z from 'zod'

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
  .output(z.object({ is_healthy: z.boolean().meta({ examples: [true] }) }))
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
    z.object({
      server_time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1603400958947] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
