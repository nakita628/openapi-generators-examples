import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutScheduledActionRequestSchema, PutScheduledActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServicePutScheduledActionRouter = t.router({
  postXAmzTargetAnyScaleFrontendServicePutScheduledAction: t.procedure
    .input(Schema.toStandardSchemaV1(PutScheduledActionRequestSchema))
    .output(Schema.toStandardSchemaV1(PutScheduledActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
