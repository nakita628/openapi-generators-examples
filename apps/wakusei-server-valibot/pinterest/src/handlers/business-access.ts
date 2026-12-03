import { os } from '@orpc/server'
import * as v from 'valibot'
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
} from '../components'

export const postBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccounts = os
  .route({
    method: 'POST',
    path: '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts',
    tags: ['business_access_relationships'],
    summary: 'Create a Brand Account',
    description:
      'Create a Brand Account that will be a child business of a business hierarchy. Request must contain name, username, and country.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_hierarchy_id: v.pipe(
        v.string(),
        v.regex(/^\d+$/),
        v.minCodePoints(1),
        v.maxCodePoints(20),
      ),
      about: v.optional(v.pipe(v.string(), v.description('Brand Account about information'))),
      country: CountrySchema,
      name: v.pipe(v.string(), v.description('Brand Account name')),
      profile_image: v.optional(BrandAccountProfileImageSchema),
      username: v.pipe(v.string(), v.description('Brand Account username')),
      website: v.optional(v.pipe(v.string(), v.description('Brand Account website'))),
    }),
  )
  .output(BrandAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessAccessBusinessHierarchyBusinessHierarchyIdBrandAccountsBrandAccountId = os
  .route({
    method: 'PATCH',
    path: '/business_access/business_hierarchy/{business_hierarchy_id}/brand_accounts/{brand_account_id}',
    tags: ['business_access_relationships'],
    summary: 'Update a Brand Account',
    description: 'Update an existing Brand Account',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      brand_account_id: v.string(),
      business_hierarchy_id: v.pipe(
        v.string(),
        v.regex(/^\d+$/),
        v.minCodePoints(1),
        v.maxCodePoints(20),
      ),
      about: v.optional(v.pipe(v.string(), v.description('Brand Account about information'))),
      contact_email: v.optional(
        v.pipe(v.string(), v.description('Public contact email shown on the business profile.')),
      ),
      contact_phone: v.optional(
        v.pipe(
          v.string(),
          v.description('Public contact phone number shown on the business profile.'),
        ),
      ),
      contact_phone_country: v.optional(
        v.pipe(
          v.string(),
          v.description('ISO country code (e.g. "US") of the public contact phone number.'),
        ),
      ),
      country: v.optional(CountrySchema),
      enable_profile_address: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the retail-location address is shown on the public business profile.',
          ),
        ),
      ),
      impressum_url: v.optional(
        v.pipe(
          v.string(),
          v.description('Impressum URL (legal ownership statement, required in DE/AT/CH).'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Brand Account name'))),
      profile_image: v.optional(BrandAccountProfileImageUpdateSchema),
      profile_place: v.optional(
        v.pipe(
          BrandAccountProfilePlaceSchema,
          v.description(
            'Retail-location address, shown on the public business profile when enable_profile_address is true.',
          ),
        ),
      ),
      username: v.optional(v.pipe(v.string(), v.description('Brand Account username'))),
      website: v.optional(v.pipe(v.string(), v.description('Brand Account website'))),
    }),
  )
  .output(BrandAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessAccessBusinessRmnInvitesBusinessRelationshipInviteIdAuthProcessAction = os
  .route({
    method: 'POST',
    path: '/business_access/business_rmn_invites/{business_relationship_invite_id}/auth_process_action',
    tags: ['business_access_invite'],
    summary: 'Process RMN business relationship invite action',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nProcess an RMN business relationship invite based on requested actions, such as accept, reject, resend, or cancel.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
      action: v.pipe(
        BusinessInviteActionSchema,
        v.description('Processing action to take on the invite.'),
        v.metadata({ examples: ['ACCEPT'] }),
      ),
      brand_acceptance_details: v.optional(
        v.pipe(
          BrandAcceptanceDetailsCreateSchema,
          v.description(
            'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
          ),
          v.metadata({
            examples: [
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
      ),
      business_entity_id: v.pipe(
        PinterestLibIntegerFormatTypeSchema,
        v.description('Unique identifier of the business entity acting on the invite.'),
        v.metadata({ examples: ['7009386627073'] }),
      ),
      rmn_acceptance_details: v.optional(
        v.pipe(
          RmnAcceptanceDetailsCreateSchema,
          v.description(
            'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
          ),
          v.metadata({
            examples: [
              {
                asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
                domain_destinations: ['pinterest.com'],
              },
            ],
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
