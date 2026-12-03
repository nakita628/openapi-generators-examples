import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEventBusesRequestSchema, ListEventBusesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListEventBusesRouter = t.router({
  postXAmzTargetAWSEventsListEventBuses: t.procedure
    .input(Schema.toStandardSchemaV1(ListEventBusesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListEventBusesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
