import { initTRPC, TRPCError } from '@trpc/server'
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
  UpdateBusinessMembershipsBodySchema,
  UpdateBusinessMembershipsResponseSchema,
  UpdateInvitesResultsResponseArraySchema,
  UpdateMemberAssetAccessItemSchema,
  UpdateMemberAssetsResultsResponseArraySchema,
  UpdatePartnerAssetAccessItemSchema,
  UpdatePartnerAssetsResultsResponseArraySchema,
  UserBusinessRoleBindingSchema,
  UserSingleAssetBindingSchema,
} from '../components'

const t = initTRPC.create()

export const businessesRouter = t.router({
  getBusinessesEmployers: t.procedure
    .input(
      v.object({
        assets_summary: v.optional(v.boolean(), true),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserBusinessRoleBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesInvites: t.procedure
    .input(AuthRespondInvitesBodySchema)
    .output(RespondToInvitesResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAdAccountRequests: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.optional(PinterestLibIntegerFormatTypeSchema),
        request_ids: v.optional(v.array(PinterestLibIntegerFormatTypeSchema)),
        statuses: v.optional(v.array(AgencyOwnedAdAccountRequestStatusSchema)),
        request_direction: v.optional(AgencyOwnedAdAccountRequestDirectionSchema, 'ALL'),
      }),
    )
    .output(v.array(AgencyOwnedAdAccountRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsReject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalytics: t.procedure
    .input(
      v.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: v.optional(v.picklist(['RMN_DEDICATED', 'ALL_BUSINESS']), 'RMN_DEDICATED'),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: v.optional(v.pipe(v.array(MetricsObjectiveTypeSchema), v.minLength(1))),
        click_window_days: v.optional(
          v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']),
          'DAYS_30',
        ),
        engagement_window_days: v.optional(
          v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']),
          'DAYS_30',
        ),
        view_window_days: v.optional(
          v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']),
          'DAYS_1',
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        campaign_summary_statuses: v.optional(
          v.pipe(v.array(MetricsCampaignSummaryStatusSchema), v.minLength(1)),
        ),
        metrics: v.pipe(v.array(ReportingColumnSchema), v.minLength(1)),
        break_down_type: v.optional(
          v.picklist(['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT']),
          'AD_ACCOUNT',
        ),
        search_value: v.optional(v.string()),
        countries_filter: v.optional(v.array(CountrySchema)),
        advertisers_exclude_filter: v.optional(v.array(PinterestLibIntegerFormatTypeSchema)),
        advertiser_active_filter: v.optional(v.boolean()),
        partner_ids: v.optional(v.string()),
      }),
    )
    .output(BusinessAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalyticsAggregatedTimeline: t.procedure
    .input(
      v.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: v.optional(v.picklist(['RMN_DEDICATED', 'ALL_BUSINESS']), 'RMN_DEDICATED'),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: v.optional(v.pipe(v.array(MetricsObjectiveTypeSchema), v.minLength(1))),
        click_window_days: v.optional(
          v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']),
          'DAYS_30',
        ),
        engagement_window_days: v.optional(
          v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']),
          'DAYS_30',
        ),
        view_window_days: v.optional(
          v.picklist(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60']),
          'DAYS_1',
        ),
        conversion_report_time: v.optional(
          v.picklist(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']),
          'TIME_OF_AD_ACTION',
        ),
        campaign_summary_statuses: v.optional(
          v.pipe(v.array(MetricsCampaignSummaryStatusSchema), v.minLength(1)),
        ),
        break_down_type: v.optional(v.picklist(['PARTNER', 'AD_ACCOUNT']), 'PARTNER'),
        metrics: v.pipe(v.array(ReportingColumnSchema), v.minLength(1), v.maxLength(2)),
        granularity: GranularitySchema,
      }),
    )
    .output(BusinessAggregatedTimelineAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAssetGroups: t.procedure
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
        asset_group_types: v.pipe(AssetGroupTypesCreateSchema, v.description('Asset group types.')),
      }),
    )
    .output(AssetGroupInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdAssetGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAssetGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssets: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        permissions: v.optional(v.array(PermissionsWithOwnerSchema)),
        child_asset_id: v.optional(
          v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        ),
        asset_group_id: v.optional(
          v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        ),
        asset_type: v.optional(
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
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        sort_by: v.optional(AssetSortBySchema),
        sort_ascending: v.optional(v.boolean(), true),
        search_by: v.optional(AssetSearchBySchema),
        search_value: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(BusinessAssetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdMembers: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        fetch_system_users: v.optional(v.boolean(), false),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserSingleAssetBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdPartners: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserSingleAssetBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiences: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        order: v.optional(OrderSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(AudienceSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesAdAccountsShared: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesBusinessesShared: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiencesSharedAccounts: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        audience_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)),
        account_type: v.optional(AudienceAccountTypeSchema, 'AD_ACCOUNT'),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(SharedAudienceAccountSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdInvites: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1)),
        assets_summary: v.optional(v.boolean(), false),
        is_member: v.optional(v.boolean(), true),
        invite_status: v.optional(v.pipe(v.array(InviteFilterStatusSchema), v.minLength(1))),
        invite_type: v.optional(InviteTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(InviteResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvites: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdInvites: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvitesAssetsAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembers: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        fetch_system_users: v.optional(v.boolean(), false),
        assets_summary: v.optional(v.boolean(), false),
        business_roles: v.optional(v.array(MemberBusinessRoleSchema)),
        member_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(UserBusinessRoleBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembers: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        body: UpdateBusinessMembershipsBodySchema,
      }),
    )
    .output(UpdateBusinessMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembersAssetsAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembersAssetsAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembersMemberIdAssets: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        member_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_type: v.optional(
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
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        sort_by: v.optional(AssetSortBySchema),
        sort_ascending: v.optional(v.boolean(), true),
        search_by: v.optional(AssetSearchBySchema),
        search_value: v.optional(v.string()),
        asset_permission_type: v.optional(AssetPermissionTypeSchema),
        ad_account_statuses: v.optional(v.array(NonDraftEntityStatusSchema)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(BusinessMemberAssetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdPartners: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        assets_summary: v.optional(v.boolean(), false),
        partner_type: v.optional(PartnerTypeSchema),
        partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        sort_ascending: v.optional(v.boolean()),
        business_partner_type: v.optional(BusinessPartnerTypeSchema),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(BusinessPartnersGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartners: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdPartnersAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdPartnersPartnerIdAdAccountRequest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
        v.object({
          business_id: v.pipe(
            v.string(),
            v.regex(/^\d+$/),
            v.minCodePoints(1),
            v.maxCodePoints(20),
          ),
          partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
        v.object({
          business_id: v.pipe(
            v.string(),
            v.regex(/^\d+$/),
            v.minCodePoints(1),
            v.maxCodePoints(20),
          ),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBusinessesBusinessIdPartnersPartnerIdAssets: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_type: v.optional(v.picklist(['INTERNAL', 'EXTERNAL']), 'INTERNAL'),
        asset_type: v.optional(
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
        start_index: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        sort_by: v.optional(AssetSortBySchema),
        sort_ascending: v.optional(v.boolean(), true),
        search_by: v.optional(AssetSearchBySchema),
        search_value: v.optional(v.string()),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({
        bookmark: v.optional(v.nullable(v.string())),
        items: v.array(BaseBusinessAssetsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRequestsAssetsAccess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnContractsContractId: t.procedure
    .input(
      v.object({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        client_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1))),
      }),
    )
    .output(RmnBillingContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdRmnContractsContractIdProcess: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_type: PartnerTypeSchema,
        acting_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/))),
      }),
    )
    .output(AllowedDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        partner_type: v.optional(PartnerTypeSchema),
        client_business_id: v.optional(v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1))),
      }),
    )
    .output(v.array(RmnBillingContractHistoryEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRmnPartnersPartnerIdInvite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdSystemUsersSystemUserId: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        system_user_id: v.pipe(
          v.string(),
          v.regex(/^\d+$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
        name: v.pipe(v.string(), v.description('New system user name')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
