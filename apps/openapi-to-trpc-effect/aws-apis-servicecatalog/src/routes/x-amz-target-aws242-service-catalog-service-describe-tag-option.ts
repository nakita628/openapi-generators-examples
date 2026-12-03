import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTagOptionInputSchema, DescribeTagOptionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeTagOptionRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeTagOption: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTagOptionInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeTagOptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
