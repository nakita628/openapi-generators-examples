import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeModelPackageGroupInputSchema,
  DescribeModelPackageGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelPackageGroupRouter = t.router({
  postXAmzTargetSageMakerDescribeModelPackageGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeModelPackageGroupInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeModelPackageGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
