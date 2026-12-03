import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelStepsInputSchema, CancelStepsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCancelStepsRouter = t.router({
  postXAmzTargetElasticMapReduceCancelSteps: t.procedure
    .input(Schema.toStandardSchemaV1(CancelStepsInputSchema))
    .output(Schema.toStandardSchemaV1(CancelStepsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
