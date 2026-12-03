import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAlgorithmInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteAlgorithmRouter = t.router({
  postXAmzTargetSageMakerDeleteAlgorithm: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAlgorithmInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
