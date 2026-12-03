import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeModelPackageInputSchema, DescribeModelPackageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelPackageRouter = t.router({
  postXAmzTargetSageMakerDescribeModelPackage: t.procedure
    .input(DescribeModelPackageInputSchema)
    .output(DescribeModelPackageOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
