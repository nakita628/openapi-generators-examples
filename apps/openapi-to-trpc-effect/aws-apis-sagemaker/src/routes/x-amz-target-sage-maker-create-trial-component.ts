import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTrialComponentRequestSchema,
  CreateTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTrialComponentRouter = t.router({
  postXAmzTargetSageMakerCreateTrialComponent: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTrialComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTrialComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
