import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateActionTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709UpdateActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709UpdateActionType: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateActionTypeInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
