import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccountAttributesRequestSchema,
  DescribeAccountAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeAccountAttributesRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributes: t.procedure
    .input(DescribeAccountAttributesRequestSchema)
    .output(DescribeAccountAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
