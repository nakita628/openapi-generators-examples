import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAutoMLJobV2RequestSchema, DescribeAutoMLJobV2ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAutoMLJobV2Router = t.router({
  postXAmzTargetSageMakerDescribeAutoMLJobV2: t.procedure
    .input(DescribeAutoMLJobV2RequestSchema)
    .output(DescribeAutoMLJobV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
