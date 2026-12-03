import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AgencyOwnedAdAccountPermissionSchema,
  AgencyOwnedAdAccountRequestDirectionSchema,
  AgencyOwnedAdAccountRequestSchema,
  AgencyOwnedAdAccountRequestStatusSchema,
  AgencyOwnedPartnerAdAccountRequestSchema,
  AllowedDomainsSchema,
  AssetGroupBindingSchema,
  AssetGroupDeletionSchema,
  AssetGroupInputSchema,
  AssetGroupModificationSchema,
  AssetGroupTypesCreateSchema,
  AssetGroupUpdateErrorSchema,
  AssetGroupUpdateItemReadOrUpdateItemSchema,
  AssetPermissionTypeSchema,
  AssetSearchBySchema,
  AssetSortBySchema,
  AssetSourceSchema,
  AudienceAccountTypeSchema,
  AudienceSchema,
  AuthRespondInvitesBodySchema,
  BaseBusinessAssetsSchema,
  BrandInviteDetailsCreateSchema,
  BusinessAggregatedTimelineAnalyticsSchema,
  BusinessAnalyticsSchema,
  BusinessAssetsGetResponseSchema,
  BusinessInviteOrPartnerIdSchema,
  BusinessMemberAssetsGetResponseSchema,
  BusinessPartnerIdTypeSchema,
  BusinessPartnerTypeSchema,
  BusinessPartnersGetResponseSchema,
  BusinessRoleForInviteSchema,
  BusinessToAdAccountSharedAudienceSchema,
  BusinessToBusinessSharedAudienceSchema,
  CancelInvitesResponseSchema,
  CountrySchema,
  CreateAssetAccessRequestItemSchema,
  CreateAssetAccessRequestResponseSchema,
  CreateAssetInvitesRequestItemSchema,
  CreateInvitesResultsResponseArraySchema,
  CurrencySchema,
  DeleteBusinessMembershipMemberSchema,
  DeleteBusinessPartnersSchema,
  DeleteMemberAccessResultsResponseArraySchema,
  DeleteMemberAssetAccessItemSchema,
  DeletePartnerAssetAccessItemSchema,
  DeletePartnerAssetAccessResultsResponseArraySchema,
  GranularitySchema,
  InviteFilterStatusSchema,
  InviteResponseSchema,
  InviteTypeSchema,
  MemberBusinessRoleSchema,
  MetricsCampaignSummaryStatusSchema,
  MetricsObjectiveTypeSchema,
  NonDraftEntityStatusSchema,
  NullablePartnerTypeSchema,
  OperationTypeSchema,
  OrderSchema,
  PartnerTypeSchema,
  PermissionsWithOwnerSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
  ReportingColumnSchema,
  RespondToInvitesResponseArraySchema,
  RmnBillingContractHistoryEntrySchema,
  RmnBillingContractSchema,
  RmnInviteDetailsCreateSchema,
  RmnPartnershipInviteSchema,
  SharedAudienceAccountSchema,
  UpdateBusinessMembershipsResponseSchema,
  UpdateInvitesResultsResponseArraySchema,
  UpdateMemberAssetAccessItemSchema,
  UpdateMemberAssetsResultsResponseArraySchema,
  UpdatePartnerAssetAccessItemSchema,
  UpdatePartnerAssetsResultsResponseArraySchema,
  UserBusinessRoleBindingSchema,
  UserSingleAssetBindingSchema,
} from '../components'

export const getBusinessesEmployers = os
  .route({
    method: 'GET',
    path: '/businesses/employers',
    tags: ['business_access_relationships'],
    summary: 'List business employers for user',
    description: "Get all of the viewing user's business employers.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      assets_summary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(UserBusinessRoleBindingSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesInvites = os
  .route({
    method: 'PATCH',
    path: '/businesses/invites',
    tags: ['business_access_invite'],
    summary: 'Accept or decline an invite/request',
    description: 'Accept or decline invites or requests.',
    successDescription: 'The request has succeeded.',
  })
  .input(AuthRespondInvitesBodySchema)
  .output(RespondToInvitesResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAdAccountRequests = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/ad_account_requests',
    tags: ['business_access_invite'],
    summary: 'Get AOAA requests',
    description: 'Get Agency Owned Ad Account (AOAA) requests.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_id: v.optional(PinterestLibIntegerFormatTypeSchema),
      request_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AgencyOwnedAdAccountRequestStatusSchema),
        ),
      ),
      request_direction: v.optional(v.optional(AgencyOwnedAdAccountRequestDirectionSchema, 'ALL')),
    }),
  )
  .output(v.array(AgencyOwnedAdAccountRequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdAdAccountRequestsAccept = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/ad_account_requests/accept',
    tags: ['business_access_invite'],
    summary: 'Accept AOAA requests',
    description:
      "Bulk accept agency owned ad account (AOAA) requests on behalf of the requesting business. Each accepted request transitions to ACCEPTED and the owning business's biz admins/owner are notified by email.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      request_ids: v.pipe(
        v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1)),
        v.description('A list of agency owned ad account request ids to accept.'),
        v.metadata({ examples: [['9367193228913481', '9367193228913482']] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdAdAccountRequestsReject = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/ad_account_requests/reject',
    tags: ['business_access_invite'],
    summary: 'Reject AOAA requests',
    description:
      "Bulk reject agency owned ad account (AOAA) requests on behalf of the requesting business. Each rejected request transitions to DECLINED and the owning business's biz admins/owner are notified by email.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      request_ids: v.pipe(
        v.pipe(v.array(PinterestLibIntegerFormatTypeSchema), v.minLength(1)),
        v.description('A list of agency owned ad account request ids to reject.'),
        v.metadata({ examples: [['9367193228913481', '9367193228913482']] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAnalytics = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/analytics',
    tags: ['business_access_analytics'],
    summary: 'Get business analytics',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics broken down by the requested entity type per entity over the requested time window.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: PinterestLibIntegerFormatTypeSchema,
      rmn_account_scope: AssetSourceSchema,
      metric_scope: v.optional(
        v.optional(v.picklist(['RMN_DEDICATED', 'ALL_BUSINESS']), 'RMN_DEDICATED'),
      ),
      start_date: PinterestLibISO8601DateFormatSchema,
      end_date: PinterestLibISO8601DateFormatSchema,
      objective_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MetricsObjectiveTypeSchema),
          v.minLength(1),
        ),
      ),
      click_window_days: v.optional(
        v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
      ),
      engagement_window_days: v.optional(
        v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
      ),
      view_window_days: v.optional(
        v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_1'),
      ),
      conversion_report_time: v.optional(
        v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
      ),
      campaign_summary_statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MetricsCampaignSummaryStatusSchema),
          v.minLength(1),
        ),
      ),
      metrics: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ReportingColumnSchema),
        v.minLength(1),
      ),
      break_down_type: v.optional(
        v.optional(
          v.picklist(['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT']),
          'AD_ACCOUNT',
        ),
      ),
      search_value: v.optional(v.string()),
      countries_filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CountrySchema),
        ),
      ),
      advertisers_exclude_filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PinterestLibIntegerFormatTypeSchema),
        ),
      ),
      advertiser_active_filter: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      partner_ids: v.optional(v.string()),
    }),
  )
  .output(BusinessAnalyticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAnalyticsAggregatedTimeline = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/analytics/aggregated_timeline',
    tags: ['business_access_analytics'],
    summary: 'Get aggregated timeline business analytics',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet aggregated analytics across business entities over a timeline.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: PinterestLibIntegerFormatTypeSchema,
      rmn_account_scope: AssetSourceSchema,
      metric_scope: v.optional(
        v.optional(v.picklist(['RMN_DEDICATED', 'ALL_BUSINESS']), 'RMN_DEDICATED'),
      ),
      start_date: PinterestLibISO8601DateFormatSchema,
      end_date: PinterestLibISO8601DateFormatSchema,
      objective_types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MetricsObjectiveTypeSchema),
          v.minLength(1),
        ),
      ),
      click_window_days: v.optional(
        v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
      ),
      engagement_window_days: v.optional(
        v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_30'),
      ),
      view_window_days: v.optional(
        v.optional(v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']), 'DAYS_1'),
      ),
      conversion_report_time: v.optional(
        v.optional(v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']), 'TIME_OF_AD_ACTION'),
      ),
      campaign_summary_statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MetricsCampaignSummaryStatusSchema),
          v.minLength(1),
        ),
      ),
      break_down_type: v.optional(v.optional(v.picklist(['PARTNER', 'AD_ACCOUNT']), 'PARTNER')),
      metrics: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ReportingColumnSchema),
        v.minLength(1),
        v.maxLength(2),
      ),
      granularity: GranularitySchema,
    }),
  )
  .output(BusinessAggregatedTimelineAnalyticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdAssetGroups = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/asset_groups',
    tags: ['business_access_assets'],
    summary: 'Create a new asset group.',
    description:
      'Create a new asset group with the specified parameters.\n- An [asset group](https://help.pinterest.com/en/business/article/asset-groups) is a custom group of assets based on how you would like to manage your accounts.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_group: v.optional(AssetGroupBindingSchema),
      asset_group_description: v.pipe(
        v.string(),
        v.description('Asset group description.'),
        v.metadata({ examples: ['Asset groups that has ad accounts shared in Canada'] }),
      ),
      asset_group_name: v.pipe(
        v.string(),
        v.description('Asset Group name.'),
        v.metadata({ examples: ['Canada Ad Accounts'] }),
      ),
      asset_group_types: AssetGroupTypesCreateSchema,
    }),
  )
  .output(AssetGroupInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdAssetGroups = os
  .route({
    method: 'DELETE',
    path: '/businesses/{business_id}/asset_groups',
    tags: ['business_access_assets'],
    summary: 'Delete asset groups.',
    description: 'Delete a batch of asset groups.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_groups_to_delete: v.pipe(
        v.array(PinterestLibIntegerFormatTypeSchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(AssetGroupDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdAssetGroups = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/asset_groups',
    tags: ['business_access_assets'],
    summary: 'Update asset groups.',
    description: 'Update a batch of asset groups with the specified parameters.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_groups_to_update: v.optional(
        v.pipe(
          v.array(AssetGroupUpdateItemReadOrUpdateItemSchema),
          v.description('A list of asset groups and the data that will be used to update them.'),
        ),
      ),
      exceptions: v.optional(
        v.pipe(
          v.array(AssetGroupUpdateErrorSchema),
          v.description(
            'A list of errors associated with the asset groups. Will be returned if there is an error.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      updated_asset_groups: v.optional(
        v.pipe(
          v.array(AssetGroupBindingSchema),
          v.description('A list of successfully edited asset groups.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(AssetGroupModificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAssets = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/assets',
    tags: ['business_access_assets'],
    summary: 'List business assets',
    description:
      'Get all the assets the requesting business has access to. This includes assets the business owns and assets the business has access to through partnerships.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      permissions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PermissionsWithOwnerSchema),
        ),
      ),
      child_asset_id: v.optional(
        v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      ),
      asset_group_id: v.optional(
        v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      ),
      asset_type: v.optional(
        v.optional(
          v.picklist([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ]),
          'AD_ACCOUNT',
        ),
      ),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort_by: v.optional(AssetSortBySchema),
      sort_ascending: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      search_by: v.optional(AssetSearchBySchema),
      search_value: v.optional(v.string()),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(BusinessAssetsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAssetsAssetIdMembers = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/assets/{asset_id}/members',
    tags: ['business_access_assets'],
    summary: 'Get members with access to asset',
    description:
      'Get all the members the requesting business has granted access to on the given asset.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      fetch_system_users: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(UserSingleAssetBindingSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAssetsAssetIdPartners = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/assets/{asset_id}/partners',
    tags: ['business_access_assets'],
    summary: 'Get partners with access to asset',
    description:
      'Get all the partners the requesting business has granted access to on the given asset.\nNote: If the asset has been shared with you, an empty array will be returned. This is because an asset shared with\nyou cannot be shared with a different partner.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(UserSingleAssetBindingSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAudiences = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/audiences',
    tags: ['audience_sharing'],
    summary: 'List received audiences for a business',
    description: 'Get a list of received audiences for the given business.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      order: v.optional(OrderSchema),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AudienceSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdAudiencesAdAccountsShared = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/audiences/ad_accounts/shared',
    tags: ['audience_sharing'],
    summary: 'Update audience sharing from a business to ad accounts',
    description:
      'From a business, share a specific audience with other ad account(s), or revoke access to a previously shared audience.\n\n- If the business is the owner of the audience, it can share with any ad account within the same business hierarchy.\n- If the business is the recipient of the audience, it can share with any of its owned ad accounts.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      audience_id: v.pipe(
        PinterestLibIntegerFormatTypeSchema,
        v.description('Unique identifier of an audience'),
        v.metadata({ examples: ['2542621871096'] }),
      ),
      operation_type: OperationTypeSchema,
      recipient_account_ids: v.pipe(
        v.array(PinterestLibIntegerFormatTypeSchema),
        v.description(
          'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
        ),
      ),
    }),
  )
  .output(BusinessToAdAccountSharedAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdAudiencesBusinessesShared = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/audiences/businesses/shared',
    tags: ['audience_sharing'],
    summary: 'Update audience sharing between businesses',
    description:
      'From a business, share a specific audience with another business account, or revoke access to a previously shared audience. Only the audience owner can share the audience with other businesses, and the recipient business must be within the same business hierarchy.\n\nThis endpoint is not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      audience_id: v.pipe(
        PinterestLibIntegerFormatTypeSchema,
        v.description('Unique identifier of an audience'),
        v.metadata({ examples: ['2542621871096'] }),
      ),
      operation_type: OperationTypeSchema,
      recipient_business_ids: v.pipe(
        v.array(PinterestLibIntegerFormatTypeSchema),
        v.description(
          'Business IDs to share with or revoke from (request) / that received the audience (response).',
        ),
      ),
    }),
  )
  .output(BusinessToBusinessSharedAudienceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdAudiencesSharedAccounts = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/audiences/shared/accounts',
    tags: ['audience_sharing'],
    summary: 'List accounts with access to an audience owned by a business',
    description:
      'List all ad accounts and/or businesses that have access to a specific audience. The audience must either be owned by an ad account in the requesting business, or it must have been shared with the requesting business. If the requesting business is not the owner of the audience, only ad accounts owned by the requesting business will be returned.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      audience_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
      account_type: v.optional(AudienceAccountTypeSchema, 'AD_ACCOUNT'),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(SharedAudienceAccountSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdInvites = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/invites',
    tags: ['business_access_invite'],
    summary: 'Get invites/requests',
    description: 'Get the membership/partnership invites and/or requests for the authorized user.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
      assets_summary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      is_member: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      invite_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InviteFilterStatusSchema),
          v.minLength(1),
        ),
      ),
      invite_type: v.optional(InviteTypeSchema),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(InviteResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdInvites = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/invites',
    tags: ['business_access_invite'],
    summary: 'Create invites or requests',
    description:
      'Create batch invites or requests. Can create batch invites or requests as described below.\n- Invite members to join the business. This would required specifying the following:\n    - invite_type="MEMBER_INVITE"\n    - business_role="EMPLOYEE" OR business_role="BIZ_ADMIN" (To learn more about business roles, visit\n    https://help.pinterest.com/en/business/article/profile-permissions-in-business-access.)\n    - members\n- Invite partners to access your business assets. This would require specifying the following:\n    - invite_type="PARTNER_INVITE"\n    - business_role="PARTNER"\n    - partners\n- Request to be a partner so you can access their assets. This would require specifying the following:\n    - invite_type="PARTNER_REQUEST"\n    - business_role="PARTNER"\n    - partners',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
      business_role: v.pipe(BusinessRoleForInviteSchema, v.metadata({ examples: ['BIZ_ADMIN'] })),
      invite_type: InviteTypeSchema,
      members: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
          ),
          v.metadata({ examples: [['business0101', 'user@business.com']] }),
        ),
      ),
      partners: v.optional(
        v.pipe(
          v.pipe(v.array(BusinessInviteOrPartnerIdSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
          ),
          v.metadata({ examples: [['809944451643622187', '766456567741825556']] }),
        ),
      ),
    }),
  )
  .output(CreateInvitesResultsResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdInvites = os
  .route({
    method: 'DELETE',
    path: '/businesses/{business_id}/invites',
    tags: ['business_access_invite'],
    summary: 'Cancel invites/requests',
    description: 'Cancel membership/partnership invites and/or requests.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
      invite_ids: v.pipe(
        v.pipe(v.array(BusinessInviteOrPartnerIdSchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of invite/request ids to cancel.'),
      ),
    }),
  )
  .output(CancelInvitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdInvitesAssetsAccess = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/invites/assets/access',
    tags: ['business_access_invite'],
    summary: 'Update invite/request with an asset permission',
    description:
      'Assign asset permissions information to an existing invite/request. Can be used to:\n- Request access to a partner\'s asset. Note: This is only for when no existing partnership exists. If an existing\n  partnership exists, use "Create a request to access an existing partner\'s assets" to request access to your\n  partner\'s assets.\n    - invite_type="PARTNER_REQUEST"\n- Invite a partner to access your business assets. Note: This is only for when there is no existing partnership.\n  If there is an existing partnership, use "Assign/Update partner asset permissions" to assign a partner access to\n  new assets.\n    - invite_type="PARTNER_INVITE"\n- Invite a member to access your business assets. Note: This is only for when there is no existing membership.\n  If there is an existing membership, use "Assign/Update member asset permissions" to assign a member access to new\n  assets.\n    - invite_type="MEMBER_INVITE"\n\nTo learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      invites: v.pipe(
        v.array(CreateAssetInvitesRequestItemSchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(UpdateInvitesResultsResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdMembers = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/members',
    tags: ['business_access_relationships'],
    summary: 'Get business members',
    description:
      "Get all members of the specified business. The return response will include the member's business_role and assets they have access to if assets_summary=TRUE",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      fetch_system_users: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      assets_summary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      business_roles: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MemberBusinessRoleSchema),
        ),
      ),
      member_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(UserBusinessRoleBindingSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdMembers = os
  .route({
    method: 'DELETE',
    path: '/businesses/{business_id}/members',
    tags: ['business_access_relationships'],
    summary: 'Terminate business memberships',
    description: 'Terminate memberships between the specified members and your business.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      members: v.pipe(
        v.array(DeleteBusinessMembershipMemberSchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(v.partial(v.object({ deleted_members: v.array(PinterestLibIntegerFormatTypeSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdMembers = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/members',
    tags: ['business_access_relationships'],
    summary: "Update member's business role",
    description: "Update a member's business role within the business.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
    }),
  )
  .output(UpdateBusinessMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdMembersAssetsAccess = os
  .route({
    method: 'DELETE',
    path: '/businesses/{business_id}/members/assets/access',
    tags: ['business_access_assets'],
    summary: 'Delete member access to asset',
    description: "Terminate multiple members' access to an asset.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      accesses: v.pipe(
        v.pipe(v.array(DeleteMemberAssetAccessItemSchema), v.minLength(1), v.maxLength(100)),
        v.description('List of members asset access to be deleted'),
      ),
    }),
  )
  .output(DeleteMemberAccessResultsResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdMembersAssetsAccess = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/members/assets/access',
    tags: ['business_access_assets'],
    summary: 'Assign/Update member asset permissions',
    description:
      "Grant multiple members access to assets and/or update multiple member's exisiting permissions to an asset.\nNote: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be applicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of the type PROFILE.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      accesses: v.optional(
        v.pipe(
          v.pipe(v.array(UpdateMemberAssetAccessItemSchema), v.minLength(1), v.maxLength(50)),
          v.description('List of member asset accesses to assign or update.'),
        ),
      ),
    }),
  )
  .output(UpdateMemberAssetsResultsResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdMembersMemberIdAssets = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/members/{member_id}/assets',
    tags: ['business_access_assets'],
    summary: 'Get assets assigned to a member',
    description:
      'Get assets on which you assigned asset permissions to the given member. Can be used to:\n- get all assets, regardless of asset type or\n- get assets of one asset type by using the asset_type query.\nThe return response will include the permissions the member has to that asset and the asset type.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      member_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_type: v.optional(
        v.optional(
          v.picklist([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_TAG',
          ]),
          'AD_ACCOUNT',
        ),
      ),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort_by: v.optional(AssetSortBySchema),
      sort_ascending: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      search_by: v.optional(AssetSearchBySchema),
      search_value: v.optional(v.string()),
      asset_permission_type: v.optional(AssetPermissionTypeSchema),
      ad_account_statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(NonDraftEntityStatusSchema),
        ),
      ),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(BusinessMemberAssetsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdPartners = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/partners',
    tags: ['business_access_relationships'],
    summary: 'Get business partners',
    description:
      "Get all partners of the specified business.\n\nIf the assets_summary=TRUE and:\n- partner_type=INTERNAL, the business assets returned are your business assets the partner has access to.\n- partner_type=EXTERNAL, the business assets returned are your partner's business assets the partner has granted you\n  access to.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      assets_summary: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      partner_type: v.optional(PartnerTypeSchema),
      partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort_ascending: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      business_partner_type: v.optional(BusinessPartnerTypeSchema),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(BusinessPartnersGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdPartners = os
  .route({
    method: 'DELETE',
    path: '/businesses/{business_id}/partners',
    tags: ['business_access_relationships'],
    summary: 'Terminate business partnerships',
    description:
      'Terminate partnerships between the specified partners and your business.\nNote: You may only batch terminate partners of the same partner type.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_ids: v.pipe(
        v.pipe(v.array(BusinessPartnerIdTypeSchema), v.minLength(1), v.maxLength(50)),
        v.description('A list of partner ids to be deleted'),
      ),
      partner_type: v.optional(v.nullable(NullablePartnerTypeSchema)),
    }),
  )
  .output(DeleteBusinessPartnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdPartnersAssets = os
  .route({
    method: 'DELETE',
    path: '/businesses/{business_id}/partners/assets',
    tags: ['business_access_assets'],
    summary: 'Delete partner access to asset',
    description:
      "Terminate multiple partners' access to an asset. If\n- partner_type=INTERNAL: You will terminate a partner's asset access to your business assets.\n- partner_type=EXTERNAL: You will terminate your own access to your partner's business assets.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      accesses: v.pipe(
        v.pipe(v.array(DeletePartnerAssetAccessItemSchema), v.minLength(1), v.maxLength(50)),
        v.description('List of partner asset accesses to delete.'),
      ),
    }),
  )
  .output(DeletePartnerAssetAccessResultsResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdPartnersAssets = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/partners/assets',
    tags: ['business_access_assets'],
    summary: 'Assign/Update partner asset permissions',
    description:
      "Grant multiple partners access to assets and/or update multiple partner's exisiting permissions to an asset.\nIf your partner already had permissions on the asset, they will be overriden with the new permissions you assign to them.\nTo learn more about permission levels, visit https://help.pinterest.com/en/business/article/business-manager-overview\n\nNote: Not all listed permissions are applicable to each asset type. For example, PROFILE_PUBLISHER would not be\napplicable to an asset of type AD_ACCOUNT. The permission level PROFILE_PUBLISHER is only available to an asset of\nthe type PROFILE.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      accesses: v.pipe(
        v.pipe(v.array(UpdatePartnerAssetAccessItemSchema), v.minLength(1), v.maxLength(50)),
        v.description('List of partner asset accesses to assign or update.'),
      ),
    }),
  )
  .output(UpdatePartnerAssetsResultsResponseArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdPartnersPartnerIdAdAccountRequest = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/partners/{partner_id}/ad_account_request',
    tags: ['business_access_invite'],
    summary: 'Create AOAA request',
    description: 'Create a request for an Agency Owned Ad Account (AOAA).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      business_id_to_permissions: v.pipe(
        v.record(v.string(), v.array(AgencyOwnedAdAccountPermissionSchema)),
        v.description('Business id to permissions mapping.'),
        v.metadata({
          examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
        }),
      ),
      country: v.pipe(
        v.string(),
        v.description('Ad account country.'),
        v.metadata({ examples: ['US'] }),
      ),
      currency: v.optional(
        v.pipe(
          CurrencySchema,
          v.description(
            'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
          ),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Ad account name.'),
        v.metadata({ examples: ['Ad account 1'] }),
      ),
    }),
  )
  .output(AgencyOwnedPartnerAdAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
      tags: ['business_access_invite'],
      summary: 'Delete AOAA request',
      description:
        'Deletes the Agency Owned Ad Account (AOAA) request created by the business. The underlying request transitions to CANCELED rather than being hard-deleted, preserving history.',
      successStatus: 204,
      successDescription: 'Resource deleted successfully.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/businesses/{business_id}/partners/{partner_id}/ad_account_requests/{agency_owned_ad_account_request_id}',
      tags: ['business_access_invite'],
      summary: 'Update AOAA request',
      description:
        'Update a request for an Agency Owned Ad Account (AOAA). If status is updated to PENDING, the invite will be resent. Provide either business_request_status or business_id_to_permissions, but not both.',
      successDescription: 'The request has succeeded.',
    })
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        business_id_to_permissions: v.optional(
          v.pipe(
            v.record(v.string(), v.array(AgencyOwnedAdAccountPermissionSchema)),
            v.description('Business id to permissions mapping.'),
            v.metadata({
              examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
            }),
          ),
        ),
        business_request_status: v.optional(
          v.pipe(
            AgencyOwnedAdAccountRequestStatusSchema,
            v.description(
              'New status for the request. If set to PENDING, the invite will be resent.',
            ),
            v.metadata({ examples: ['PENDING'] }),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdPartnersPartnerIdAssets = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/partners/{partner_id}/assets',
    tags: ['business_access_assets'],
    summary: 'Get assets assigned to a partner or assets assigned by a partner',
    description:
      "Can be used to get the business assets your partner has granted you access to or the business assets you have\ngranted your partner access to. If you specify:\n- partner_type=INTERNAL, you will retrieve your business assets that the partner has access to.\n- partner_type=EXTERNAL, you will retrieve the partner's business assets that the partner has granted you access to.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_type: v.optional(v.optional(v.picklist(['INTERNAL', 'EXTERNAL']), 'INTERNAL')),
      asset_type: v.optional(
        v.optional(
          v.picklist([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ]),
          'AD_ACCOUNT',
        ),
      ),
      start_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort_by: v.optional(AssetSortBySchema),
      sort_ascending: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      search_by: v.optional(AssetSearchBySchema),
      search_value: v.optional(v.string()),
      bookmark: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      bookmark: v.optional(v.nullable(v.string())),
      items: v.array(BaseBusinessAssetsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdRequestsAssetsAccess = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/requests/assets/access',
    tags: ['business_access_invite'],
    summary: "Create a request to access an existing partner's assets.",
    description:
      "Create a request to access an existing partner's assets with the specified permissions. The request will be sent to the partner for approval. The assets that can be requested are ad accounts and profiles.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      asset_requests: v.pipe(
        v.array(CreateAssetAccessRequestItemSchema),
        v.minLength(1),
        v.maxLength(100),
      ),
    }),
  )
  .output(CreateAssetAccessRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdRmnContractsContractId = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/rmn/contracts/{contract_id}',
    tags: ['rmn_billing_contract'],
    summary: 'Get RMN billing contract by ID',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet a specific RMN billing contract by ID with a signed download URL.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      contract_id: PinterestLibIntegerFormatTypeSchema,
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      client_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1))),
    }),
  )
  .output(RmnBillingContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdRmnContractsContractIdProcess = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/rmn/contracts/{contract_id}/process',
    tags: ['rmn_billing_contract'],
    summary: 'Accept RMN billing contract',
    description: 'Accept an RMN billing contract',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      contract_id: v.pipe(v.string(), v.regex(/^\d+$/)),
      client_business_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.description('Client business ID the user is acting on behalf of'),
          v.metadata({ examples: ['5497558851751312312'] }),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z]{2}$/)),
          v.description('The language of the RMN contract being accepted'),
          v.metadata({ examples: ['EN'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/rmn/partners/{partner_id}/allowed_domains',
    tags: ['business_access_relationships'],
    summary: 'Get allowed domains between RMN and Brand relationship',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet all the allowed domains between RMN and Brand relationship',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_type: PartnerTypeSchema,
      acting_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
    }),
  )
  .output(AllowedDomainsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory = os
  .route({
    method: 'GET',
    path: '/businesses/{business_id}/rmn/partners/{partner_id}/contracts/history',
    tags: ['rmn_billing_contract'],
    summary: 'Get RMN billing contract history',
    description: 'Get the history of RMN billing contracts between a business and the partner.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      partner_type: v.optional(PartnerTypeSchema),
      client_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1))),
    }),
  )
  .output(v.array(RmnBillingContractHistoryEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessesBusinessIdRmnPartnersPartnerIdInvite = os
  .route({
    method: 'POST',
    path: '/businesses/{business_id}/rmn/partners/{partner_id}/invite',
    tags: ['business_access_invite'],
    summary: 'Create a RMN partnership invite',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreates a RMN partnership invite from an RMN to a potential Brand. Currently, invites from Brands to RMNs are not supported.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
      partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
      brand_invite_details: v.optional(
        v.pipe(
          BrandInviteDetailsCreateSchema,
          v.description(
            'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
          ),
          v.metadata({ examples: [{ rmn_dedicated_ad_account_id: '123456789012345678' }] }),
        ),
      ),
      rmn_invite_details: v.optional(
        v.pipe(
          RmnInviteDetailsCreateSchema,
          v.description(
            'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
          ),
          v.metadata({
            examples: [
              {
                asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
                domain_restrictions: ['example.com'],
              },
            ],
          }),
        ),
      ),
    }),
  )
  .output(RmnPartnershipInviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessesBusinessIdSystemUsersSystemUserId = os
  .route({
    method: 'PATCH',
    path: '/businesses/{business_id}/system_users/{system_user_id}',
    tags: ['business_access_relationships'],
    summary: 'Update a system user information.',
    description: 'Update a system user information such as name.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      system_user_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      name: v.pipe(v.string(), v.description('New system user name')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
