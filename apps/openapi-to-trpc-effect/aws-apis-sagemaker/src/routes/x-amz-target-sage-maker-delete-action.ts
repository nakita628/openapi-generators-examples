import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteActionRequestSchema, DeleteActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteActionRouter = t.router({
  postXAmzTargetSageMakerDeleteAction: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteActionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
