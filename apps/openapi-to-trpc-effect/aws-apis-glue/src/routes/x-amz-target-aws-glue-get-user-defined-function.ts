import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetUserDefinedFunctionRequestSchema,
  GetUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueGetUserDefinedFunction: t.procedure
    .input(Schema.toStandardSchemaV1(GetUserDefinedFunctionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUserDefinedFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
