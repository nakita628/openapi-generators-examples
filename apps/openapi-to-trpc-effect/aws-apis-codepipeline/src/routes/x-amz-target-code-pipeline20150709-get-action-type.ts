import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetActionTypeInputSchema, GetActionTypeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709GetActionType: t.procedure
    .input(Schema.toStandardSchemaV1(GetActionTypeInputSchema))
    .output(Schema.toStandardSchemaV1(GetActionTypeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
