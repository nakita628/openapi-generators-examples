import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateTrialComponentRequestSchema,
  UpdateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerUpdateTrialComponent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTrialComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTrialComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
