import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTrialRequestSchema, DeleteTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteTrialRouter = t.router({
  postXAmzTargetSageMakerDeleteTrial: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTrialRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTrialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
