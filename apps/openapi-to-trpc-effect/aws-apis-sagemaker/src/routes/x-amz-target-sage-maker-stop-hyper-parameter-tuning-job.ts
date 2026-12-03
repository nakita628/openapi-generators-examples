import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopHyperParameterTuningJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerStopHyperParameterTuningJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopHyperParameterTuningJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
