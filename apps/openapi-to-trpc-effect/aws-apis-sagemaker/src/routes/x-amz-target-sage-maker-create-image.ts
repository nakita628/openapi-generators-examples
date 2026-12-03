import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateImageRequestSchema, CreateImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateImageRouter = t.router({
  postXAmzTargetSageMakerCreateImage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
