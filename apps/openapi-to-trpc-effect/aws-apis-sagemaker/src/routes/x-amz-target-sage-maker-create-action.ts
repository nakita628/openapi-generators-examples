import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateActionRequestSchema, CreateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateActionRouter = t.router({
  postXAmzTargetSageMakerCreateAction: t.procedure
    .input(Schema.toStandardSchemaV1(CreateActionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
