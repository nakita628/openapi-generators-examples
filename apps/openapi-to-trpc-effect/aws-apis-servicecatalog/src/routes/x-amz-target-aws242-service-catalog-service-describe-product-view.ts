import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProductViewInputSchema, DescribeProductViewOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProductViewRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProductView: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProductViewInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProductViewOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
