import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutomotivePartsCompatibilityPolicyResponseSchema,
  ExtendedProducerResponsibilityPolicyResponseSchema,
  HazardousMaterialDetailsResponseSchema,
  ItemConditionPolicyResponseSchema,
  ListingStructurePolicyResponseSchema,
  NegotiatedPricePolicyResponseSchema,
  ReturnPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const marketplaceRouter = t.router({
  getMarketplaceMarketplaceIdGetAutomotivePartsCompatibilityPolicies: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), marketplace_id: z.string() }))
    .output(AutomotivePartsCompatibilityPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), marketplace_id: z.string() }))
    .output(ExtendedProducerResponsibilityPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetHazardousMaterialsLabels: t.procedure
    .input(z.object({ marketplace_id: z.string() }))
    .output(HazardousMaterialDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetItemConditionPolicies: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), marketplace_id: z.string() }))
    .output(ItemConditionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetListingStructurePolicies: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), marketplace_id: z.string() }))
    .output(ListingStructurePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetNegotiatedPricePolicies: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), marketplace_id: z.string() }))
    .output(NegotiatedPricePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetReturnPolicies: t.procedure
    .input(z.object({ filter: z.string().exactOptional(), marketplace_id: z.string() }))
    .output(ReturnPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
