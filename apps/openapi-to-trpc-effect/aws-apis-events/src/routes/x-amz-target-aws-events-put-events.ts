import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutEventsRequestSchema, PutEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutEventsRouter = t.router({
  postXAmzTargetAWSEventsPutEvents: t.procedure
    .input(Schema.toStandardSchemaV1(PutEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
