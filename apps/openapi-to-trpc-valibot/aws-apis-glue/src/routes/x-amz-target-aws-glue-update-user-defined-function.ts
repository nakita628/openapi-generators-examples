import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateUserDefinedFunctionRequestSchema,
  UpdateUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueUpdateUserDefinedFunction: t.procedure
    .input(UpdateUserDefinedFunctionRequestSchema)
    .output(UpdateUserDefinedFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
