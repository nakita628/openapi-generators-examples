import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        assets_summary: z.boolean().default(true).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserBusinessRoleBindingSchema),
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
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: PinterestLibIntegerFormatTypeSchema.exactOptional(),
        request_ids: z.array(PinterestLibIntegerFormatTypeSchema).exactOptional(),
        statuses: z.array(AgencyOwnedAdAccountRequestStatusSchema).exactOptional(),
        request_direction:
          AgencyOwnedAdAccountRequestDirectionSchema.default('ALL').exactOptional(),
      }),
    )
    .output(z.array(AgencyOwnedAdAccountRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsAccept: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        request_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .min(1)
          .meta({
            description: 'A list of agency owned ad account request ids to accept.',
            examples: [['9367193228913481', '9367193228913482']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsReject: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        request_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .min(1)
          .meta({
            description: 'A list of agency owned ad account request ids to reject.',
            examples: [['9367193228913481', '9367193228913482']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalytics: t.procedure
    .input(
      z.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: z
          .enum(['RMN_DEDICATED', 'ALL_BUSINESS'])
          .default('RMN_DEDICATED')
          .exactOptional(),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: z.array(MetricsObjectiveTypeSchema).min(1).exactOptional(),
        click_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        engagement_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        view_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_1')
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_summary_statuses: z
          .array(MetricsCampaignSummaryStatusSchema)
          .min(1)
          .exactOptional(),
        metrics: z.array(ReportingColumnSchema).min(1),
        break_down_type: z
          .enum(['PARTNER', 'PINNER_LIST', 'AD_ACCOUNT', 'CAMPAIGN', 'PIN', 'AD_FORMAT'])
          .default('AD_ACCOUNT')
          .exactOptional(),
        search_value: z.string().exactOptional(),
        countries_filter: z.array(CountrySchema).exactOptional(),
        advertisers_exclude_filter: z.array(PinterestLibIntegerFormatTypeSchema).exactOptional(),
        advertiser_active_filter: z.boolean().exactOptional(),
        partner_ids: z.string().exactOptional(),
      }),
    )
    .output(BusinessAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalyticsAggregatedTimeline: t.procedure
    .input(
      z.object({
        business_id: PinterestLibIntegerFormatTypeSchema,
        rmn_account_scope: AssetSourceSchema,
        metric_scope: z
          .enum(['RMN_DEDICATED', 'ALL_BUSINESS'])
          .default('RMN_DEDICATED')
          .exactOptional(),
        start_date: PinterestLibISO8601DateFormatSchema,
        end_date: PinterestLibISO8601DateFormatSchema,
        objective_types: z.array(MetricsObjectiveTypeSchema).min(1).exactOptional(),
        click_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        engagement_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_30')
          .exactOptional(),
        view_window_days: z
          .enum(['DAYS_0', 'DAYS_1', 'DAYS_7', 'DAYS_30', 'DAYS_60'])
          .default('DAYS_1')
          .exactOptional(),
        conversion_report_time: z
          .enum(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION'])
          .default('TIME_OF_AD_ACTION')
          .exactOptional(),
        campaign_summary_statuses: z
          .array(MetricsCampaignSummaryStatusSchema)
          .min(1)
          .exactOptional(),
        break_down_type: z.enum(['PARTNER', 'AD_ACCOUNT']).default('PARTNER').exactOptional(),
        metrics: z.array(ReportingColumnSchema).min(1).max(2),
        granularity: GranularitySchema,
      }),
    )
    .output(BusinessAggregatedTimelineAnalyticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_group: AssetGroupBindingSchema.exactOptional(),
        asset_group_description: z
          .string()
          .meta({
            description: 'Asset group description.',
            examples: ['Asset groups that has ad accounts shared in Canada'],
          }),
        asset_group_name: z
          .string()
          .meta({ description: 'Asset Group name.', examples: ['Canada Ad Accounts'] }),
        asset_group_types: AssetGroupTypesCreateSchema.meta({ description: 'Asset group types.' }),
      }),
    )
    .output(AssetGroupInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_groups_to_delete: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(50),
      }),
    )
    .output(AssetGroupDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_groups_to_update: z
          .array(AssetGroupUpdateItemReadOrUpdateItemSchema)
          .meta({
            description: 'A list of asset groups and the data that will be used to update them.',
          })
          .exactOptional(),
        exceptions: z
          .array(AssetGroupUpdateErrorSchema)
          .meta({
            description:
              'A list of errors associated with the asset groups. Will be returned if there is an error.',
            readOnly: true,
          })
          .exactOptional(),
        updated_asset_groups: z
          .array(AssetGroupBindingSchema)
          .meta({ description: 'A list of successfully edited asset groups.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(AssetGroupModificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        permissions: z.array(PermissionsWithOwnerSchema).exactOptional(),
        child_asset_id: z.string().regex(/^\d+$/).min(1).max(20).exactOptional(),
        asset_group_id: z.string().regex(/^\d+$/).min(1).max(20).exactOptional(),
        asset_type: z
          .enum([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z.int().min(0).default(0).exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.boolean().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(BusinessAssetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdMembers: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
        start_index: z.int().min(0).default(0).exactOptional(),
        fetch_system_users: z.boolean().default(false).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserSingleAssetBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdPartners: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
        start_index: z.int().min(0).default(0).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserSingleAssetBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiences: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        order: OrderSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(AudienceSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesAdAccountsShared: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        audience_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Unique identifier of an audience',
          examples: ['2542621871096'],
        }),
        operation_type: OperationTypeSchema,
        recipient_account_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .meta({
            description:
              'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
          }),
      }),
    )
    .output(BusinessToAdAccountSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesBusinessesShared: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        audience_id: PinterestLibIntegerFormatTypeSchema.meta({
          description: 'Unique identifier of an audience',
          examples: ['2542621871096'],
        }),
        operation_type: OperationTypeSchema,
        recipient_business_ids: z
          .array(PinterestLibIntegerFormatTypeSchema)
          .meta({
            description:
              'Business IDs to share with or revoke from (request) / that received the audience (response).',
          }),
      }),
    )
    .output(BusinessToBusinessSharedAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiencesSharedAccounts: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        audience_id: z.string().regex(/^\d+$/).max(18),
        account_type: AudienceAccountTypeSchema.default('AD_ACCOUNT'),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(SharedAudienceAccountSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdInvites: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        assets_summary: z.boolean().default(false).exactOptional(),
        is_member: z.boolean().default(true).exactOptional(),
        invite_status: z.array(InviteFilterStatusSchema).min(1).exactOptional(),
        invite_type: InviteTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(InviteResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvites: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        business_role: BusinessRoleForInviteSchema.meta({ examples: ['BIZ_ADMIN'] }),
        invite_type: InviteTypeSchema,
        members: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
            examples: [['business0101', 'user@business.com']],
          })
          .exactOptional(),
        partners: z
          .array(BusinessInviteOrPartnerIdSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
            examples: [['809944451643622187', '766456567741825556']],
          })
          .exactOptional(),
      }),
    )
    .output(CreateInvitesResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdInvites: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        invite_ids: z
          .array(BusinessInviteOrPartnerIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of invite/request ids to cancel.' }),
      }),
    )
    .output(CancelInvitesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvitesAssetsAccess: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        invites: z.array(CreateAssetInvitesRequestItemSchema).min(1).max(50),
      }),
    )
    .output(UpdateInvitesResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembers: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        fetch_system_users: z.boolean().default(false).exactOptional(),
        assets_summary: z.boolean().default(false).exactOptional(),
        business_roles: z.array(MemberBusinessRoleSchema).exactOptional(),
        member_ids: z.string().max(500).exactOptional(),
        start_index: z.int().min(0).default(0).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(UserBusinessRoleBindingSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembers: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        members: z.array(DeleteBusinessMembershipMemberSchema).min(1).max(50),
      }),
    )
    .output(
      z.object({ deleted_members: z.array(PinterestLibIntegerFormatTypeSchema).exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembers: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        body: UpdateBusinessMembershipsBodySchema,
      }),
    )
    .output(UpdateBusinessMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembersAssetsAccess: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(DeleteMemberAssetAccessItemSchema)
          .min(1)
          .max(100)
          .meta({ description: 'List of members asset access to be deleted' }),
      }),
    )
    .output(DeleteMemberAccessResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembersAssetsAccess: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(UpdateMemberAssetAccessItemSchema)
          .min(1)
          .max(50)
          .meta({ description: 'List of member asset accesses to assign or update.' })
          .exactOptional(),
      }),
    )
    .output(UpdateMemberAssetsResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembersMemberIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        member_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_type: z
          .enum(['AD_ACCOUNT', 'PROFILE', 'ASSET_GROUP', 'CATALOG', 'CONSUMER', 'CONVERSION_TAG'])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z.int().min(0).default(0).exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.boolean().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        asset_permission_type: AssetPermissionTypeSchema.exactOptional(),
        ad_account_statuses: z.array(NonDraftEntityStatusSchema).exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(BusinessMemberAssetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdPartners: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        assets_summary: z.boolean().default(false).exactOptional(),
        partner_type: PartnerTypeSchema.exactOptional(),
        partner_ids: z.string().max(500).exactOptional(),
        start_index: z.int().min(0).default(0).exactOptional(),
        sort_ascending: z.boolean().exactOptional(),
        business_partner_type: BusinessPartnerTypeSchema.exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(BusinessPartnersGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartners: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_ids: z
          .array(BusinessPartnerIdTypeSchema)
          .min(1)
          .max(50)
          .meta({ description: 'A list of partner ids to be deleted' }),
        partner_type: NullablePartnerTypeSchema.nullable().exactOptional(),
      }),
    )
    .output(DeleteBusinessPartnersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(DeletePartnerAssetAccessItemSchema)
          .min(1)
          .max(50)
          .meta({ description: 'List of partner asset accesses to delete.' }),
      }),
    )
    .output(DeletePartnerAssetAccessResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdPartnersAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        accesses: z
          .array(UpdatePartnerAssetAccessItemSchema)
          .min(1)
          .max(50)
          .meta({ description: 'List of partner asset accesses to assign or update.' }),
      }),
    )
    .output(UpdatePartnerAssetsResultsResponseArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdPartnersPartnerIdAdAccountRequest: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        business_id_to_permissions: z
          .record(z.string(), z.array(AgencyOwnedAdAccountPermissionSchema))
          .meta({
            description: 'Business id to permissions mapping.',
            examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
          }),
        country: z.string().meta({ description: 'Ad account country.', examples: ['US'] }),
        currency: CurrencySchema.meta({
          description:
            'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
        }).exactOptional(),
        name: z.string().meta({ description: 'Ad account name.', examples: ['Ad account 1'] }),
      }),
    )
    .output(AgencyOwnedPartnerAdAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
        z.object({
          business_id: z.string().regex(/^\d+$/).min(1).max(20),
          partner_id: z.string().regex(/^\d+$/).min(1).max(20),
          agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
        z.object({
          business_id: z.string().regex(/^\d+$/).min(1).max(20),
          partner_id: z.string().regex(/^\d+$/).min(1).max(20),
          agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
          business_id_to_permissions: z
            .record(z.string(), z.array(AgencyOwnedAdAccountPermissionSchema))
            .meta({
              description: 'Business id to permissions mapping.',
              examples: [{ business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] }],
            })
            .exactOptional(),
          business_request_status: AgencyOwnedAdAccountRequestStatusSchema.meta({
            description:
              'New status for the request. If set to PENDING, the invite will be resent.',
            examples: ['PENDING'],
          }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBusinessesBusinessIdPartnersPartnerIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_type: z.enum(['INTERNAL', 'EXTERNAL']).default('INTERNAL').exactOptional(),
        asset_type: z
          .enum([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ])
          .default('AD_ACCOUNT')
          .exactOptional(),
        start_index: z.int().min(0).default(0).exactOptional(),
        sort_by: AssetSortBySchema.exactOptional(),
        sort_ascending: z.boolean().default(true).exactOptional(),
        search_by: AssetSearchBySchema.exactOptional(),
        search_value: z.string().exactOptional(),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({
        bookmark: z.string().nullable().exactOptional(),
        items: z.array(BaseBusinessAssetsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRequestsAssetsAccess: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_requests: z.array(CreateAssetAccessRequestItemSchema).min(1).max(100),
      }),
    )
    .output(CreateAssetAccessRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnContractsContractId: t.procedure
    .input(
      z.object({
        contract_id: PinterestLibIntegerFormatTypeSchema,
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        client_business_id: z.string().regex(/^\d+$/).min(1).exactOptional(),
      }),
    )
    .output(RmnBillingContractSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdRmnContractsContractIdProcess: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        contract_id: z.string().regex(/^\d+$/),
        client_business_id: z
          .string()
          .regex(/^\d+$/)
          .meta({
            description: 'Client business ID the user is acting on behalf of',
            examples: ['5497558851751312312'],
          })
          .exactOptional(),
        language: z
          .string()
          .regex(/^[a-zA-Z]{2}$/)
          .meta({
            description: 'The language of the RMN contract being accepted',
            examples: ['EN'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_type: PartnerTypeSchema,
        acting_business_id: z.string().regex(/^\d+$/).exactOptional(),
      }),
    )
    .output(AllowedDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_id: z.string().regex(/^\d+$/).min(1).max(20),
        partner_type: PartnerTypeSchema.exactOptional(),
        client_business_id: z.string().regex(/^\d+$/).min(1).exactOptional(),
      }),
    )
    .output(z.array(RmnBillingContractHistoryEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRmnPartnersPartnerIdInvite: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1),
        partner_id: z.string().regex(/^\d+$/).min(1),
        brand_invite_details: BrandInviteDetailsCreateSchema.meta({
          description:
            'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
          examples: [{ rmn_dedicated_ad_account_id: '123456789012345678' }],
        }).exactOptional(),
        rmn_invite_details: RmnInviteDetailsCreateSchema.meta({
          description:
            'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
          examples: [
            {
              asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
              domain_restrictions: ['example.com'],
            },
          ],
        }).exactOptional(),
      }),
    )
    .output(RmnPartnershipInviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdSystemUsersSystemUserId: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        system_user_id: z.string().regex(/^\d+$/).min(1).max(20),
        name: z.string().meta({ description: 'New system user name' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
