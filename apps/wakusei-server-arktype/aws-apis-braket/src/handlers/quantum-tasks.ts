import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

export const postQuantumTasks = os
  .route({
    method: 'POST',
    path: '/quantum-tasks',
    description: 'Searches for tasks that match the specified filter values.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      filters: type(type(SearchQuantumTasksFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('Array of <code>SearchQuantumTasksFilter</code> objects.'),
    }),
  )
  .output(SearchQuantumTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
