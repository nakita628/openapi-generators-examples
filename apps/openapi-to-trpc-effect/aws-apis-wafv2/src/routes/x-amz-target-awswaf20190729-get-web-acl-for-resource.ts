import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetWebACLForResourceRouter = t.router({
  postXAmzTargetAWSWAF20190729GetWebACLForResource: t.procedure
    .input(Schema.toStandardSchemaV1(GetWebACLForResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(GetWebACLForResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
