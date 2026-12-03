import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePageRequestSchema, DescribePageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDescribePageRouter = t.router({
  postXAmzTargetSSMContactsDescribePage: t.procedure
    .input(DescribePageRequestSchema)
    .output(DescribePageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
