import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateUserDefinedFunctionRequestSchema,
  CreateUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueCreateUserDefinedFunction: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUserDefinedFunctionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateUserDefinedFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
