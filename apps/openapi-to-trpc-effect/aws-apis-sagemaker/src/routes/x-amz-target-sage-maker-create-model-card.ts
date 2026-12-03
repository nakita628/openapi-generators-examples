import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateModelCardRequestSchema, CreateModelCardResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelCardRouter = t.router({
  postXAmzTargetSageMakerCreateModelCard: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelCardRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
