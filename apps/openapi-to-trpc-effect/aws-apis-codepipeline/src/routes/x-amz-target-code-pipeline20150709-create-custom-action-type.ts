import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCustomActionTypeInputSchema,
  CreateCustomActionTypeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709CreateCustomActionTypeRouter = t.router({
  postXAmzTargetCodePipeline20150709CreateCustomActionType: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomActionTypeInputSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomActionTypeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
