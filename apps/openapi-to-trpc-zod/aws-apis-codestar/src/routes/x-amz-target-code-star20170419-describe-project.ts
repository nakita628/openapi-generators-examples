import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeProjectRequestSchema, DescribeProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419DescribeProjectRouter = t.router({
  postXAmzTargetCodeStar20170419DescribeProject: t.procedure
    .input(DescribeProjectRequestSchema)
    .output(DescribeProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
