import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHumanTaskUiRequestSchema, CreateHumanTaskUiResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateHumanTaskUiRouter = t.router({
  postXAmzTargetSageMakerCreateHumanTaskUi: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHumanTaskUiRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHumanTaskUiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
