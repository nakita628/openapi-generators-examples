import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateUserDefinedFunctionRequestSchema,
  CreateUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueCreateUserDefinedFunction: t.procedure
    .input(CreateUserDefinedFunctionRequestSchema)
    .output(CreateUserDefinedFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
