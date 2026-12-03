import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeServiceActionInputSchema, DescribeServiceActionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeServiceActionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeServiceAction: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeServiceActionInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeServiceActionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
