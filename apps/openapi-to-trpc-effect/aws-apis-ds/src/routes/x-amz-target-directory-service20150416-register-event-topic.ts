import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterEventTopicRequestSchema, RegisterEventTopicResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RegisterEventTopicRouter = t.router({
  postXAmzTargetDirectoryService20150416RegisterEventTopic: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterEventTopicRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterEventTopicResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
