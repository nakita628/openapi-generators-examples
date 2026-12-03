import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteUserDefinedFunctionRequestSchema,
  DeleteUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueDeleteUserDefinedFunction: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteUserDefinedFunctionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteUserDefinedFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
