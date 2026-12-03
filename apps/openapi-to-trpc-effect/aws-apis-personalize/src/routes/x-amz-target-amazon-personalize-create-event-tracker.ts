import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEventTrackerRequestSchema, CreateEventTrackerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateEventTrackerRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateEventTracker: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEventTrackerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEventTrackerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
