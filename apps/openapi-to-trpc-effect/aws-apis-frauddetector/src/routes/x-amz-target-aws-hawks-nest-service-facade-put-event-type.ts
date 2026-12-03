import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutEventTypeRequestSchema, PutEventTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutEventTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutEventType: t.procedure
    .input(Schema.toStandardSchemaV1(PutEventTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(PutEventTypeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
