import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelRouter = t.router({
  postXAmzTargetSageMakerDeleteModel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
