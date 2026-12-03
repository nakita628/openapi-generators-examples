import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.String), marketplace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomotivePartsCompatibilityPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetExtendedProducerResponsibilityPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.String), marketplace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedProducerResponsibilityPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetHazardousMaterialsLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HazardousMaterialDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetItemConditionPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.String), marketplace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemConditionPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetListingStructurePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.String), marketplace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListingStructurePolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetNegotiatedPricePolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.String), marketplace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NegotiatedPricePolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketplaceMarketplaceIdGetReturnPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.optionalKey(Schema.String), marketplace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReturnPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
