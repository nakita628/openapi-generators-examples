import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLoaRequestSchema, LoaSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeLoaRouter = t.router({
  postXAmzTargetOvertureServiceDescribeLoa: t.procedure
    .input(DescribeLoaRequestSchema)
    .output(LoaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
