import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEventSourcesRequestSchema, ListEventSourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListEventSourcesRouter = t.router({
  postXAmzTargetAWSEventsListEventSources: t.procedure
    .input(Schema.toStandardSchemaV1(ListEventSourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListEventSourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
