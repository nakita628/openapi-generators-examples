import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string').describe('Task ID') }))
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
