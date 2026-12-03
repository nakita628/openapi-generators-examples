import { os } from '@orpc/server'
import * as z from 'zod'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

export const postQuantumTasks = os
  .route({
    method: 'POST',
    path: '/quantum-tasks',
    description: 'Searches for tasks that match the specified filter values.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(SearchQuantumTasksFilterSchema)
        .min(0)
        .max(10)
        .meta({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
    }),
  )
  .output(SearchQuantumTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
