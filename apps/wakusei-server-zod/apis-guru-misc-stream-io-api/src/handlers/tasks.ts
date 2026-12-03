import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTaskResponseSchema } from '../components'

export const getTasksId = os
  .route({
    method: 'GET',
    path: '/tasks/{id}',
    tags: ['Tasks'],
    summary: 'Get status of a task',
    description: 'Gets status of a task',
    successDescription: 'Get Task Response',
  })
  .input(z.object({ id: z.string().meta({ description: 'Task ID', writeOnly: true }) }))
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
