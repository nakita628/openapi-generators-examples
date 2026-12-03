import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListReplaysRequestSchema, ListReplaysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListReplaysRouter = t.router({
  postXAmzTargetAWSEventsListReplays: t.procedure
    .input(Schema.toStandardSchemaV1(ListReplaysRequestSchema))
    .output(Schema.toStandardSchemaV1(ListReplaysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
