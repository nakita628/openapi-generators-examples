import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsLogGroupRequestSchema, ListTagsLogGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328ListTagsLogGroupRouter = t.router({
  postXAmzTargetLogs20140328ListTagsLogGroup: t.procedure
    .input(ListTagsLogGroupRequestSchema)
    .output(ListTagsLogGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
