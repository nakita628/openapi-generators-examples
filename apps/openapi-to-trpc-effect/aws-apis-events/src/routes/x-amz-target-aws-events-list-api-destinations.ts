import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListApiDestinationsRequestSchema, ListApiDestinationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListApiDestinationsRouter = t.router({
  postXAmzTargetAWSEventsListApiDestinations: t.procedure
    .input(Schema.toStandardSchemaV1(ListApiDestinationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListApiDestinationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
