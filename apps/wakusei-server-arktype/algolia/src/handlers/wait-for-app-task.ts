import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTaskResponseSchema } from '../components'

export const getWaitForAppTask = os
  .route({
    method: 'GET',
    path: '/waitForAppTask',
    tags: ['search'],
    summary: 'Wait for application-level operation to complete',
    description: 'Wait for a application-level task to complete.',
  })
  .input(
    type({
      taskID: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
