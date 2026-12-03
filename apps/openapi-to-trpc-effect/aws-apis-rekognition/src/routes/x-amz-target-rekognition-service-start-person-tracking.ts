import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartPersonTrackingRequestSchema, StartPersonTrackingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartPersonTrackingRouter = t.router({
  postXAmzTargetRekognitionServiceStartPersonTracking: t.procedure
    .input(Schema.toStandardSchemaV1(StartPersonTrackingRequestSchema))
    .output(Schema.toStandardSchemaV1(StartPersonTrackingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
