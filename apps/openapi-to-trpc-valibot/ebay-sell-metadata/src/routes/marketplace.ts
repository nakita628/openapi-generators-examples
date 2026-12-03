import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ filter: v.optional(v.string()), marketplace_id: v.string() }))
    .output(AutomotivePartsCompatibilityPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies: t.procedure
    .input(v.object({ filter: v.optional(v.string()), marketplace_id: v.string() }))
    .output(ExtendedProducerResponsibilityPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetHazardousMaterialsLabels: t.procedure
    .input(v.object({ marketplace_id: v.string() }))
    .output(HazardousMaterialDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetItemConditionPolicies: t.procedure
    .input(v.object({ filter: v.optional(v.string()), marketplace_id: v.string() }))
    .output(ItemConditionPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetListingStructurePolicies: t.procedure
    .input(v.object({ filter: v.optional(v.string()), marketplace_id: v.string() }))
    .output(ListingStructurePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetNegotiatedPricePolicies: t.procedure
    .input(v.object({ filter: v.optional(v.string()), marketplace_id: v.string() }))
    .output(NegotiatedPricePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetReturnPolicies: t.procedure
    .input(v.object({ filter: v.optional(v.string()), marketplace_id: v.string() }))
    .output(ReturnPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
