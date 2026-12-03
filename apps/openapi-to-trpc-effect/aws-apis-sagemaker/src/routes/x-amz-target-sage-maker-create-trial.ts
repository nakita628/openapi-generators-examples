import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTrialRequestSchema, CreateTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTrialRouter = t.router({
  postXAmzTargetSageMakerCreateTrial: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTrialRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTrialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
