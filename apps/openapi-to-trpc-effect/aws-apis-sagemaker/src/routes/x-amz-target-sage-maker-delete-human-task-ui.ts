import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHumanTaskUiRequestSchema, DeleteHumanTaskUiResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteHumanTaskUiRouter = t.router({
  postXAmzTargetSageMakerDeleteHumanTaskUi: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHumanTaskUiRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteHumanTaskUiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
