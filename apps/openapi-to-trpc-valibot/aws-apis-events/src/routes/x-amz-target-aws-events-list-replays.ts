import { initTRPC, TRPCError } from '@trpc/server'
import { ListReplaysRequestSchema, ListReplaysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListReplaysRouter = t.router({
  postXAmzTargetAWSEventsListReplays: t.procedure
    .input(ListReplaysRequestSchema)
    .output(ListReplaysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
