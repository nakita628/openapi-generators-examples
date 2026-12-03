import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchLoadStatusSchema, ListBatchLoadTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListBatchLoadTasksRouter = t.router({
  postXAmzTargetTimestream20181101ListBatchLoadTasks: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          TaskStatus: v.intersect([
            BatchLoadStatusSchema,
            v.pipe(v.any(), v.description('Status of the batch load task.')),
          ]),
        }),
      ),
    )
    .output(ListBatchLoadTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
