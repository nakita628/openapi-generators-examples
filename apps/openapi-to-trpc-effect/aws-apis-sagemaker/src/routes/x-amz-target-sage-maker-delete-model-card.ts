import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteModelCardRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelCardRouter = t.router({
  postXAmzTargetSageMakerDeleteModelCard: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteModelCardRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
