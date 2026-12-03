import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePartnerEventSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeletePartnerEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDeletePartnerEventSource: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePartnerEventSourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
