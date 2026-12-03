import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterEventTopicRequestSchema, DeregisterEventTopicResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeregisterEventTopicRouter = t.router({
  postXAmzTargetDirectoryService20150416DeregisterEventTopic: t.procedure
    .input(DeregisterEventTopicRequestSchema)
    .output(DeregisterEventTopicResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
