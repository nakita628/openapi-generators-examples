import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEventTypeRequestSchema, DeleteEventTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventType: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEventTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEventTypeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
