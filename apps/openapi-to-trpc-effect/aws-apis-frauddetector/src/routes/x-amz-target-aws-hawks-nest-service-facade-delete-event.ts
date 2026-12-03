import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEventRequestSchema, DeleteEventResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEventRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEvent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEventRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEventResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
