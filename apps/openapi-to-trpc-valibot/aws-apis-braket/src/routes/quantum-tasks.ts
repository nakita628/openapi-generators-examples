import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const quantumTasksRouter = t.router({
  postQuantumTasks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
