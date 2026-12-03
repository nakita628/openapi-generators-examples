import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTrialRequestSchema, UpdateTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateTrialRouter = t.router({
  postXAmzTargetSageMakerUpdateTrial: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTrialRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTrialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
