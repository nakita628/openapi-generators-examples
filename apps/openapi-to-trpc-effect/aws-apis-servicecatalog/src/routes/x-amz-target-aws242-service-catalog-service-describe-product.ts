import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProductInputSchema, DescribeProductOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeProductRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeProduct: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProductInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeProductOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
