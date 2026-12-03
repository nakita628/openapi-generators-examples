import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCommandInvocationRequestSchema, GetCommandInvocationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetCommandInvocationRouter = t.router({
  postXAmzTargetAmazonSSMGetCommandInvocation: t.procedure
    .input(Schema.toStandardSchemaV1(GetCommandInvocationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCommandInvocationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
