import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeContainerInputSchema, DescribeContainerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DescribeContainerRouter = t.router({
  postXAmzTargetMediaStore20170901DescribeContainer: t.procedure
    .input(DescribeContainerInputSchema)
    .output(DescribeContainerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
