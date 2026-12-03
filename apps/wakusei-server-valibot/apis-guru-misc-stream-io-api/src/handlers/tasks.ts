import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({ id: v.pipe(v.string(), v.description('Task ID'), v.metadata({ writeOnly: true })) }),
  )
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
