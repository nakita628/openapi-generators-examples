import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeConstraintInputSchema, DescribeConstraintOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeConstraintRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeConstraint: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConstraintInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeConstraintOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
