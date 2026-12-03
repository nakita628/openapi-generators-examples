import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateUserDefinedFunctionRequestSchema,
  UpdateUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueUpdateUserDefinedFunction: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserDefinedFunctionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserDefinedFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
