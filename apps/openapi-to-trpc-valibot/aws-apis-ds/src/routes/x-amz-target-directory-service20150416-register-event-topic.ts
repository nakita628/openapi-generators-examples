import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterEventTopicRequestSchema, RegisterEventTopicResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RegisterEventTopicRouter = t.router({
  postXAmzTargetDirectoryService20150416RegisterEventTopic: t.procedure
    .input(RegisterEventTopicRequestSchema)
    .output(RegisterEventTopicResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
