import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendEventRequestSchema, SendEventResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeSendEventRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeSendEvent: t.procedure
    .input(Schema.toStandardSchemaV1(SendEventRequestSchema))
    .output(Schema.toStandardSchemaV1(SendEventResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
