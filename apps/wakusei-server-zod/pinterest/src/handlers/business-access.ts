import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      business_hierarchy_id: z.string().regex(/^\d+$/).min(1).max(20),
      about: z.string().meta({ description: 'Brand Account about information' }).exactOptional(),
      country: CountrySchema,
      name: z.string().meta({ description: 'Brand Account name' }),
      profile_image: BrandAccountProfileImageSchema.exactOptional(),
      username: z.string().meta({ description: 'Brand Account username' }),
      website: z.string().meta({ description: 'Brand Account website' }).exactOptional(),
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
    z.object({
      brand_account_id: z.string(),
      business_hierarchy_id: z.string().regex(/^\d+$/).min(1).max(20),
      about: z.string().meta({ description: 'Brand Account about information' }).exactOptional(),
      contact_email: z
        .string()
        .meta({ description: 'Public contact email shown on the business profile.' })
        .exactOptional(),
      contact_phone: z
        .string()
        .meta({ description: 'Public contact phone number shown on the business profile.' })
        .exactOptional(),
      contact_phone_country: z
        .string()
        .meta({ description: 'ISO country code (e.g. "US") of the public contact phone number.' })
        .exactOptional(),
      country: CountrySchema.exactOptional(),
      enable_profile_address: z
        .boolean()
        .meta({
          description:
            'Whether the retail-location address is shown on the public business profile.',
        })
        .exactOptional(),
      impressum_url: z
        .string()
        .meta({ description: 'Impressum URL (legal ownership statement, required in DE/AT/CH).' })
        .exactOptional(),
      name: z.string().meta({ description: 'Brand Account name' }).exactOptional(),
      profile_image: BrandAccountProfileImageUpdateSchema.exactOptional(),
      profile_place: BrandAccountProfilePlaceSchema.meta({
        description:
          'Retail-location address, shown on the public business profile when enable_profile_address is true.',
      }).exactOptional(),
      username: z.string().meta({ description: 'Brand Account username' }).exactOptional(),
      website: z.string().meta({ description: 'Brand Account website' }).exactOptional(),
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
    z.object({
      business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
      action: BusinessInviteActionSchema.meta({
        description: 'Processing action to take on the invite.',
        examples: ['ACCEPT'],
      }),
      brand_acceptance_details: BrandAcceptanceDetailsCreateSchema.meta({
        description:
          'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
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
      }).exactOptional(),
      business_entity_id: PinterestLibIntegerFormatTypeSchema.meta({
        description: 'Unique identifier of the business entity acting on the invite.',
        examples: ['7009386627073'],
      }),
      rmn_acceptance_details: RmnAcceptanceDetailsCreateSchema.meta({
        description:
          'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
        examples: [
          {
            asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
            domain_destinations: ['pinterest.com'],
          },
        ],
      }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
