import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEventBusRequestSchema, CreateEventBusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateEventBusRouter = t.router({
  postXAmzTargetAWSEventsCreateEventBus: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEventBusRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEventBusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
