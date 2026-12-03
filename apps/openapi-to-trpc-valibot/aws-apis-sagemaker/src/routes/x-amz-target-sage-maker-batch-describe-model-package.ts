import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDescribeModelPackageInputSchema,
  BatchDescribeModelPackageOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerBatchDescribeModelPackageRouter = t.router({
  postXAmzTargetSageMakerBatchDescribeModelPackage: t.procedure
    .input(BatchDescribeModelPackageInputSchema)
    .output(BatchDescribeModelPackageOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
