import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateModelCardRequestSchema, UpdateModelCardResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateModelCardRouter = t.router({
  postXAmzTargetSageMakerUpdateModelCard: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateModelCardRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateModelCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
