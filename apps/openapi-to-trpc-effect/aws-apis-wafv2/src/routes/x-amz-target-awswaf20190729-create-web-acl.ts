import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateWebACLRequestSchema, CreateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
