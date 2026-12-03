import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetWebACLForResourceRouter = t.router({
  postXAmzTargetAWSWAF20190729GetWebACLForResource: t.procedure
    .input(GetWebACLForResourceRequestSchema)
    .output(GetWebACLForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
