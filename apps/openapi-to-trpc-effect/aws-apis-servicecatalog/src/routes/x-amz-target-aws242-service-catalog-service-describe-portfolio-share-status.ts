import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePortfolioShareStatusInputSchema,
  DescribePortfolioShareStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatusRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolioShareStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePortfolioShareStatusInputSchema))
    .output(Schema.toStandardSchemaV1(DescribePortfolioShareStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
