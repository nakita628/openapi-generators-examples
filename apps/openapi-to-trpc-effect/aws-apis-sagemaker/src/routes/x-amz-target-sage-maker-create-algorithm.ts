import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAlgorithmInputSchema, CreateAlgorithmOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAlgorithmRouter = t.router({
  postXAmzTargetSageMakerCreateAlgorithm: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAlgorithmInputSchema))
    .output(Schema.toStandardSchemaV1(CreateAlgorithmOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
