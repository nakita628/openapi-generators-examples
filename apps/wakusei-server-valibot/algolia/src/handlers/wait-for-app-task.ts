import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
