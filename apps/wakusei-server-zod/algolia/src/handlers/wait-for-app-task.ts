import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTaskResponseSchema } from '../components'

export const getWaitForAppTask = os
  .route({
    method: 'GET',
    path: '/waitForAppTask',
    tags: ['search'],
    summary: 'Wait for application-level operation to complete',
    description: 'Wait for a application-level task to complete.',
  })
  .input(z.object({ taskID: z.coerce.bigint().pipe(z.int64()) }))
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
