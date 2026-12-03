import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterEventTopicRequestSchema, DeregisterEventTopicResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeregisterEventTopicRouter = t.router({
  postXAmzTargetDirectoryService20150416DeregisterEventTopic: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterEventTopicRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterEventTopicResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
