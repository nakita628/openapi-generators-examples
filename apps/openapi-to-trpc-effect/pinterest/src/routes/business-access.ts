import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BrandAcceptanceDetailsCreateSchema,
  BrandAccountProfileImageSchema,
  BrandAccountProfileImageUpdateSchema,
  BrandAccountProfilePlaceSchema,
  BrandAccountSchema,
  BusinessInviteActionSchema,
  CountrySchema,
  PinterestLibIntegerFormatTypeSchema,
  RmnAcceptanceDetailsCreateSchema,
  RmnBusinessRelationshipInviteActionSchema,
} from '../components'

const t = initTRPC.create()

export const businessAccessRouter = t.router({
  postBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_hierarchy_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          about: Schema.optionalKey(
            Schema.String.annotate({ description: 'Brand Account about information' }),
          ),
          country: CountrySchema,
          name: Schema.String.annotate({ description: 'Brand Account name' }),
          profile_image: Schema.optionalKey(BrandAccountProfileImageSchema),
          username: Schema.String.annotate({ description: 'Brand Account username' }),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: 'Brand Account website' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_account_id: Schema.String,
          business_hierarchy_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          about: Schema.optionalKey(
            Schema.String.annotate({ description: 'Brand Account about information' }),
          ),
          contact_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public contact email shown on the business profile.',
            }),
          ),
          contact_phone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Public contact phone number shown on the business profile.',
            }),
          ),
          contact_phone_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ISO country code (e.g. "US") of the public contact phone number.',
            }),
          ),
          country: Schema.optionalKey(CountrySchema),
          enable_profile_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the retail-location address is shown on the public business profile.',
            }),
          ),
          impressum_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Impressum URL (legal ownership statement, required in DE/AT/CH).',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Brand Account name' })),
          profile_image: Schema.optionalKey(BrandAccountProfileImageUpdateSchema),
          profile_place: Schema.optionalKey(
            BrandAccountProfilePlaceSchema.annotate({
              description:
                'Retail-location address, shown on the public business profile when enable_profile_address is true.',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'Brand Account username' }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({ description: 'Brand Account website' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
          action: BusinessInviteActionSchema.annotate({
            description: 'Processing action to take on the invite.',
            jsonSchemaExamples: ['ACCEPT'],
          }),
          brand_acceptance_details: Schema.optionalKey(
            BrandAcceptanceDetailsCreateSchema.annotate({
              description:
                'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
              jsonSchemaExamples: [
                {
                  ad_account_name: 'ACME Tools',
                  country: 'US',
                  currency: 'USD',
                  time_zone: 'America/Los_Angeles',
                  skip_reseller: false,
                  rmn_contract_language: 'en',
                },
              ],
            }),
          ),
          business_entity_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Unique identifier of the business entity acting on the invite.',
            jsonSchemaExamples: ['7009386627073'],
          }),
          rmn_acceptance_details: Schema.optionalKey(
            RmnAcceptanceDetailsCreateSchema.annotate({
              description:
                'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
              jsonSchemaExamples: [
                {
                  asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
                  domain_destinations: ['pinterest.com'],
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RmnBusinessRelationshipInviteActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
