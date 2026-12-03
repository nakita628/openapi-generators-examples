import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const quantumTasksRouter = t.router({
  postQuantumTasks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
