import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopAutoMLJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerStopAutoMLJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopAutoMLJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
