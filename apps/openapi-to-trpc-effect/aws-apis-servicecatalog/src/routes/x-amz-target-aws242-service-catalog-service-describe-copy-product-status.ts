import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCopyProductStatusInputSchema,
  DescribeCopyProductStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatusRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeCopyProductStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCopyProductStatusInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeCopyProductStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
