import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourceSetRequestSchema, PutResourceSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutResourceSetRouter = t.router({
  postXAmzTargetAWSFMS20180101PutResourceSet: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourceSetRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResourceSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
