import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteUserDefinedFunctionRequestSchema,
  DeleteUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueDeleteUserDefinedFunction: t.procedure
    .input(DeleteUserDefinedFunctionRequestSchema)
    .output(DeleteUserDefinedFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
