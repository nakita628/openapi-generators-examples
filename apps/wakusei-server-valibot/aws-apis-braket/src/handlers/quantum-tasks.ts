import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

export const postQuantumTasks = os
  .route({
    method: 'POST',
    path: '/quantum-tasks',
    description: 'Searches for tasks that match the specified filter values.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.pipe(
        v.pipe(v.array(SearchQuantumTasksFilterSchema), v.minLength(0), v.maxLength(10)),
        v.description('Array of <code>SearchQuantumTasksFilter</code> objects.'),
      ),
    }),
  )
  .output(SearchQuantumTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
