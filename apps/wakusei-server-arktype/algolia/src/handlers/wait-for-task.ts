import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetTaskResponseSchema } from '../components'

export const getWaitForTask = os
  .route({
    method: 'GET',
    path: '/waitForTask',
    tags: ['search'],
    summary: 'Wait for operation to complete',
    description:
      'Wait for a task to complete to ensure synchronized index updates.\n\nAll Algolia write operations are asynchronous. When you make a request for a write operation, for example, to add or update records in your index, Algolia creates a task on a queue and returns a taskID. The task itself runs separately, depending on the server load.\n',
  })
  .input(
    type({
      indexName: type('string'),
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
