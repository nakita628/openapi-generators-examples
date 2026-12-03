import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeWorkingStorageInputSchema,
  DescribeWorkingStorageOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeWorkingStorageRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeWorkingStorage: t.procedure
    .input(DescribeWorkingStorageInputSchema)
    .output(DescribeWorkingStorageOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
