import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTransformJobRequestSchema, CreateTransformJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTransformJobRouter = t.router({
  postXAmzTargetSageMakerCreateTransformJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTransformJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTransformJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
