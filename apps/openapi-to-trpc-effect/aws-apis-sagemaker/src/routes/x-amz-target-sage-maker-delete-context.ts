import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContextRequestSchema, DeleteContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteContextRouter = t.router({
  postXAmzTargetSageMakerDeleteContext: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContextRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
