import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateContextRequestSchema, CreateContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateContextRouter = t.router({
  postXAmzTargetSageMakerCreateContext: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContextRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
