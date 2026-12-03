import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImageRequestSchema, DeleteImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteImageRouter = t.router({
  postXAmzTargetSageMakerDeleteImage: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImageRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
