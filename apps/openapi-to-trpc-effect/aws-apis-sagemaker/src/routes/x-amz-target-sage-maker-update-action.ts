import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateActionRequestSchema, UpdateActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateActionRouter = t.router({
  postXAmzTargetSageMakerUpdateAction: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateActionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
