import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      indexName: v.string(),
      taskID: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
