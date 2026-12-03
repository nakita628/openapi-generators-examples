import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePartnerEventSourceRequestSchema,
  CreatePartnerEventSourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreatePartnerEventSourceRouter = t.router({
  postXAmzTargetAWSEventsCreatePartnerEventSource: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePartnerEventSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePartnerEventSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
