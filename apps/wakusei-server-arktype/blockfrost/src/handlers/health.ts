import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .output(type({ is_healthy: 'boolean' }))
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
    type({
      server_time: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
