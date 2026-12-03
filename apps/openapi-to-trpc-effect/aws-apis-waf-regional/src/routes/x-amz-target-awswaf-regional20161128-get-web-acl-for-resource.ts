import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetWebACLForResourceRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetWebACLForResource: t.procedure
    .input(Schema.toStandardSchemaV1(GetWebACLForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetWebACLForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
