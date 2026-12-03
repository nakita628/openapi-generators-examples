import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListPartnerEventSourcesRequestSchema,
  ListPartnerEventSourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListPartnerEventSourcesRouter = t.router({
  postXAmzTargetAWSEventsListPartnerEventSources: t.procedure
    .input(Schema.toStandardSchemaV1(ListPartnerEventSourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListPartnerEventSourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
