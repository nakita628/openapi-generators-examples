import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTasksResponseSchema, TaskFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTasksRouter = t.router({
  postXAmzTargetFmrsServiceListTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            TaskFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
