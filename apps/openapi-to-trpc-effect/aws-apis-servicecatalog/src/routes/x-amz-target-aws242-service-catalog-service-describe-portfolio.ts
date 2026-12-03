import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePortfolioInputSchema, DescribePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribePortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(DescribePortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
