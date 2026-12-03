import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsLogGroupRequestSchema, ListTagsLogGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328ListTagsLogGroupRouter = t.router({
  postXAmzTargetLogs20140328ListTagsLogGroup: t.procedure
    .input(Schema.toStandardSchemaV1(ListTagsLogGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(ListTagsLogGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
