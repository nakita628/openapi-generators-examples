import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDescribeModelPackageInputSchema,
  BatchDescribeModelPackageOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerBatchDescribeModelPackageRouter = t.router({
  postXAmzTargetSageMakerBatchDescribeModelPackage: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDescribeModelPackageInputSchema))
    .output(Schema.toStandardSchemaV1(BatchDescribeModelPackageOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
