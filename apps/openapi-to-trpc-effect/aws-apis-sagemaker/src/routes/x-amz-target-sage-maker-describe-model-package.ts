import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeModelPackageInputSchema, DescribeModelPackageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelPackageRouter = t.router({
  postXAmzTargetSageMakerDescribeModelPackage: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelPackageInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelPackageOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
