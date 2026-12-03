import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteTrialComponentRequestSchema,
  DeleteTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteTrialComponentRouter = t.router({
  postXAmzTargetSageMakerDeleteTrialComponent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTrialComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTrialComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
