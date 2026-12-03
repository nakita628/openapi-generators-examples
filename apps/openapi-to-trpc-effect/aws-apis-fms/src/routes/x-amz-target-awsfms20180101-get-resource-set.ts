import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourceSetRequestSchema, GetResourceSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetResourceSetRouter = t.router({
  postXAmzTargetAWSFMS20180101GetResourceSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetResourceSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResourceSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
