import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPartnerEventsRequestSchema, PutPartnerEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutPartnerEventsRouter = t.router({
  postXAmzTargetAWSEventsPutPartnerEvents: t.procedure
    .input(Schema.toStandardSchemaV1(PutPartnerEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutPartnerEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
