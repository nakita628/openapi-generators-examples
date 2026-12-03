import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateContextRequestSchema, UpdateContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateContextRouter = t.router({
  postXAmzTargetSageMakerUpdateContext: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContextRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateContextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
