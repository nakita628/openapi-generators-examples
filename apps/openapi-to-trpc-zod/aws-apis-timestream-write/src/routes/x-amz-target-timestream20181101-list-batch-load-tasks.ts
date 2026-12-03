import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchLoadStatusSchema, ListBatchLoadTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListBatchLoadTasksRouter = t.router({
  postXAmzTargetTimestream20181101ListBatchLoadTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TaskStatus: z
          .intersection(
            BatchLoadStatusSchema,
            z.any().meta({ description: 'Status of the batch load task.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListBatchLoadTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
