import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateHyperParameterTuningJobRequestSchema,
  CreateHyperParameterTuningJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerCreateHyperParameterTuningJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHyperParameterTuningJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHyperParameterTuningJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
