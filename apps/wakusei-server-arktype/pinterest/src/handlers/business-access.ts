import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      business_hierarchy_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'about?': type('string').describe('Brand Account about information'),
      country: CountrySchema,
      name: type('string').describe('Brand Account name'),
      'profile_image?': BrandAccountProfileImageSchema,
      username: type('string').describe('Brand Account username'),
      'website?': type('string').describe('Brand Account website'),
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
    type({
      brand_account_id: type('string'),
      business_hierarchy_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
      'about?': type('string').describe('Brand Account about information'),
      'contact_email?': type('string').describe(
        'Public contact email shown on the business profile.',
      ),
      'contact_phone?': type('string').describe(
        'Public contact phone number shown on the business profile.',
      ),
      'contact_phone_country?': type('string').describe(
        'ISO country code (e.g. "US") of the public contact phone number.',
      ),
      'country?': CountrySchema,
      'enable_profile_address?': type('boolean').describe(
        'Whether the retail-location address is shown on the public business profile.',
      ),
      'impressum_url?': type('string').describe(
        'Impressum URL (legal ownership statement, required in DE/AT/CH).',
      ),
      'name?': type('string').describe('Brand Account name'),
      'profile_image?': BrandAccountProfileImageUpdateSchema,
      'profile_place?': BrandAccountProfilePlaceSchema.describe(
        'Retail-location address, shown on the public business profile when enable_profile_address is true.',
      ),
      'username?': type('string').describe('Brand Account username'),
      'website?': type('string').describe('Brand Account website'),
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
    type({
      business_relationship_invite_id: PinterestLibIntegerFormatTypeSchema,
      action: BusinessInviteActionSchema.describe('Processing action to take on the invite.'),
      'brand_acceptance_details?': BrandAcceptanceDetailsCreateSchema.describe(
        'Details supplied only when the Brand accepts an RMN-sent invite. Required for that accept flow and prohibited for RMN acceptance and for REJECT, CANCEL, or RESEND actions. `ad_account_name` is required within this object; all other fields are optional.',
      ),
      business_entity_id: PinterestLibIntegerFormatTypeSchema.describe(
        'Unique identifier of the business entity acting on the invite.',
      ),
      'rmn_acceptance_details?': RmnAcceptanceDetailsCreateSchema.describe(
        'Details supplied only when the RMN accepts a Brand-sent invite. Optional because resource sharing is optional, and prohibited for Brand acceptance and for REJECT, CANCEL, or RESEND actions. All fields within this object are optional.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
