import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateImageRequestSchema, UpdateImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateImageRouter = t.router({
  postXAmzTargetSageMakerUpdateImage: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateImageRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
