import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConnectionLoaRequestSchema,
  DescribeConnectionLoaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeConnectionLoaRouter = t.router({
  postXAmzTargetOvertureServiceDescribeConnectionLoa: t.procedure
    .input(DescribeConnectionLoaRequestSchema)
    .output(DescribeConnectionLoaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
