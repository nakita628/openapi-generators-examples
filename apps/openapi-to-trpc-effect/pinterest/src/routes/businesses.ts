import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets_summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(UserBusinessRoleBindingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesInvites: t.procedure
    .input(Schema.toStandardSchemaV1(AuthRespondInvitesBodySchema))
    .output(Schema.toStandardSchemaV1(RespondToInvitesResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAdAccountRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.optionalKey(PinterestLibIntegerFormatTypeSchema),
          request_ids: Schema.optionalKey(Schema.Array(PinterestLibIntegerFormatTypeSchema)),
          statuses: Schema.optionalKey(Schema.Array(AgencyOwnedAdAccountRequestStatusSchema)),
          request_direction: AgencyOwnedAdAccountRequestDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('ALL')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgencyOwnedAdAccountRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          request_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'A list of agency owned ad account request ids to accept.',
              jsonSchemaExamples: [['9367193228913481', '9367193228913482']],
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAdAccountRequestsReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          request_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema)
            .check(Schema.isMinLength(1))
            .annotate({
              description: 'A list of agency owned ad account request ids to reject.',
              jsonSchemaExamples: [['9367193228913481', '9367193228913482']],
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: PinterestLibIntegerFormatTypeSchema,
          rmn_account_scope: AssetSourceSchema,
          metric_scope: Schema.Literals(['RMN_DEDICATED', 'ALL_BUSINESS']).pipe(
            Schema.withDecodingDefault(Effect.succeed('RMN_DEDICATED')),
          ),
          start_date: PinterestLibISO8601DateFormatSchema,
          end_date: PinterestLibISO8601DateFormatSchema,
          objective_types: Schema.optionalKey(
            Schema.Array(MetricsObjectiveTypeSchema).check(Schema.isMinLength(1)),
          ),
          click_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('DAYS_30'))),
          engagement_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('DAYS_30'))),
          view_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('DAYS_1'))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          campaign_summary_statuses: Schema.optionalKey(
            Schema.Array(MetricsCampaignSummaryStatusSchema).check(Schema.isMinLength(1)),
          ),
          metrics: Schema.Array(ReportingColumnSchema).check(Schema.isMinLength(1)),
          break_down_type: Schema.Literals([
            'PARTNER',
            'PINNER_LIST',
            'AD_ACCOUNT',
            'CAMPAIGN',
            'PIN',
            'AD_FORMAT',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('AD_ACCOUNT'))),
          search_value: Schema.optionalKey(Schema.String),
          countries_filter: Schema.optionalKey(Schema.Array(CountrySchema)),
          advertisers_exclude_filter: Schema.optionalKey(
            Schema.Array(PinterestLibIntegerFormatTypeSchema),
          ),
          advertiser_active_filter: Schema.optionalKey(Schema.Boolean),
          partner_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAnalyticsAggregatedTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: PinterestLibIntegerFormatTypeSchema,
          rmn_account_scope: AssetSourceSchema,
          metric_scope: Schema.Literals(['RMN_DEDICATED', 'ALL_BUSINESS']).pipe(
            Schema.withDecodingDefault(Effect.succeed('RMN_DEDICATED')),
          ),
          start_date: PinterestLibISO8601DateFormatSchema,
          end_date: PinterestLibISO8601DateFormatSchema,
          objective_types: Schema.optionalKey(
            Schema.Array(MetricsObjectiveTypeSchema).check(Schema.isMinLength(1)),
          ),
          click_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('DAYS_30'))),
          engagement_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('DAYS_30'))),
          view_window_days: Schema.Literals([
            'DAYS_0',
            'DAYS_1',
            'DAYS_7',
            'DAYS_30',
            'DAYS_60',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('DAYS_1'))),
          conversion_report_time: Schema.Literals(['TIME_OF_AD_ACTION', 'TIME_OF_CONVERSION']).pipe(
            Schema.withDecodingDefault(Effect.succeed('TIME_OF_AD_ACTION')),
          ),
          campaign_summary_statuses: Schema.optionalKey(
            Schema.Array(MetricsCampaignSummaryStatusSchema).check(Schema.isMinLength(1)),
          ),
          break_down_type: Schema.Literals(['PARTNER', 'AD_ACCOUNT']).pipe(
            Schema.withDecodingDefault(Effect.succeed('PARTNER')),
          ),
          metrics: Schema.Array(ReportingColumnSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(2),
          ),
          granularity: GranularitySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessAggregatedTimelineAnalyticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_group: Schema.optionalKey(AssetGroupBindingSchema),
          asset_group_description: Schema.String.annotate({
            description: 'Asset group description.',
            jsonSchemaExamples: ['Asset groups that has ad accounts shared in Canada'],
          }),
          asset_group_name: Schema.String.annotate({
            description: 'Asset Group name.',
            jsonSchemaExamples: ['Canada Ad Accounts'],
          }),
          asset_group_types: AssetGroupTypesCreateSchema.annotate({
            description: 'Asset group types.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetGroupInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_groups_to_delete: Schema.Array(PinterestLibIntegerFormatTypeSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetGroupDeletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAssetGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_groups_to_update: Schema.optionalKey(
            Schema.Array(AssetGroupUpdateItemReadOrUpdateItemSchema).annotate({
              description: 'A list of asset groups and the data that will be used to update them.',
            }),
          ),
          exceptions: Schema.optionalKey(
            Schema.Array(AssetGroupUpdateErrorSchema).annotate({
              description:
                'A list of errors associated with the asset groups. Will be returned if there is an error.',
              readOnly: true,
            }),
          ),
          updated_asset_groups: Schema.optionalKey(
            Schema.Array(AssetGroupBindingSchema).annotate({
              description: 'A list of successfully edited asset groups.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetGroupModificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          permissions: Schema.optionalKey(Schema.Array(PermissionsWithOwnerSchema)),
          child_asset_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          asset_group_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          asset_type: Schema.Literals([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('AD_ACCOUNT'))),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort_by: Schema.optionalKey(AssetSortBySchema),
          sort_ascending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          search_by: Schema.optionalKey(AssetSearchBySchema),
          search_value: Schema.optionalKey(Schema.String),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessAssetsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          fetch_system_users: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(UserSingleAssetBindingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAssetsAssetIdPartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(UserSingleAssetBindingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          order: Schema.optionalKey(OrderSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(AudienceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesAdAccountsShared: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          audience_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Unique identifier of an audience',
            jsonSchemaExamples: ['2542621871096'],
          }),
          operation_type: OperationTypeSchema,
          recipient_account_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).annotate({
            description:
              'Ad account IDs to share with or revoke from (request) / that received the audience (response).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessToAdAccountSharedAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdAudiencesBusinessesShared: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          audience_id: PinterestLibIntegerFormatTypeSchema.annotate({
            description: 'Unique identifier of an audience',
            jsonSchemaExamples: ['2542621871096'],
          }),
          operation_type: OperationTypeSchema,
          recipient_business_ids: Schema.Array(PinterestLibIntegerFormatTypeSchema).annotate({
            description:
              'Business IDs to share with or revoke from (request) / that received the audience (response).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessToBusinessSharedAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdAudiencesSharedAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          audience_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
          account_type: AudienceAccountTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('AD_ACCOUNT')),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(SharedAudienceAccountSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          assets_summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          is_member: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          invite_status: Schema.optionalKey(
            Schema.Array(InviteFilterStatusSchema).check(Schema.isMinLength(1)),
          ),
          invite_type: Schema.optionalKey(InviteTypeSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(InviteResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          business_role: BusinessRoleForInviteSchema.annotate({
            jsonSchemaExamples: ['BIZ_ADMIN'],
          }),
          invite_type: InviteTypeSchema,
          members: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(1), Schema.isMaxLength(50))
              .annotate({
                description:
                  'A list of usernames, emails, or a mix of them. Should be used if invite_type is MEMBER_INVITE',
                jsonSchemaExamples: [['business0101', 'user@business.com']],
              }),
          ),
          partners: Schema.optionalKey(
            Schema.Array(BusinessInviteOrPartnerIdSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(50))
              .annotate({
                description:
                  'A list of partner_id. Should be used if invite_type is PARTNER_INVITE or PARTNER_REQUEST',
                jsonSchemaExamples: [['809944451643622187', '766456567741825556']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInvitesResultsResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          invite_ids: Schema.Array(BusinessInviteOrPartnerIdSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'A list of invite/request ids to cancel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelInvitesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdInvitesAssetsAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          invites: Schema.Array(CreateAssetInvitesRequestItemSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInvitesResultsResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          fetch_system_users: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          assets_summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          business_roles: Schema.optionalKey(Schema.Array(MemberBusinessRoleSchema)),
          member_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(UserBusinessRoleBindingSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          members: Schema.Array(DeleteBusinessMembershipMemberSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(50),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted_members: Schema.optionalKey(Schema.Array(PinterestLibIntegerFormatTypeSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          body: UpdateBusinessMembershipsBodySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBusinessMembershipsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdMembersAssetsAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          accesses: Schema.Array(DeleteMemberAssetAccessItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({ description: 'List of members asset access to be deleted' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMemberAccessResultsResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdMembersAssetsAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          accesses: Schema.optionalKey(
            Schema.Array(UpdateMemberAssetAccessItemSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(50))
              .annotate({ description: 'List of member asset accesses to assign or update.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMemberAssetsResultsResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdMembersMemberIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          member_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_type: Schema.Literals([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_TAG',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('AD_ACCOUNT'))),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort_by: Schema.optionalKey(AssetSortBySchema),
          sort_ascending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          search_by: Schema.optionalKey(AssetSearchBySchema),
          search_value: Schema.optionalKey(Schema.String),
          asset_permission_type: Schema.optionalKey(AssetPermissionTypeSchema),
          ad_account_statuses: Schema.optionalKey(Schema.Array(NonDraftEntityStatusSchema)),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessMemberAssetsGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdPartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          assets_summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          partner_type: Schema.optionalKey(PartnerTypeSchema),
          partner_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort_ascending: Schema.optionalKey(Schema.Boolean),
          business_partner_type: Schema.optionalKey(BusinessPartnerTypeSchema),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessPartnersGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_ids: Schema.Array(BusinessPartnerIdTypeSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'A list of partner ids to be deleted' }),
          partner_type: Schema.optionalKey(Schema.NullOr(NullablePartnerTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBusinessPartnersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          accesses: Schema.Array(DeletePartnerAssetAccessItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'List of partner asset accesses to delete.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePartnerAssetAccessResultsResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdPartnersAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          accesses: Schema.Array(UpdatePartnerAssetAccessItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'List of partner asset accesses to assign or update.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePartnerAssetsResultsResponseArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdPartnersPartnerIdAdAccountRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          business_id_to_permissions: Schema.Record(
            Schema.String,
            Schema.Array(AgencyOwnedAdAccountPermissionSchema),
          ).annotate({
            description: 'Business id to permissions mapping.',
            jsonSchemaExamples: [
              { business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] },
            ],
          }),
          country: Schema.String.annotate({
            description: 'Ad account country.',
            jsonSchemaExamples: ['US'],
          }),
          currency: Schema.optionalKey(
            CurrencySchema.annotate({
              description:
                'Ad account currency. Defaults to the default currency of the ad account country when omitted.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'Ad account name.',
            jsonSchemaExamples: ['Ad account 1'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgencyOwnedPartnerAdAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            business_id: Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
            partner_id: Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
            agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchBusinessesBusinessIdPartnersPartnerIdAdAccountRequestsAgencyOwnedAdAccountRequestId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            business_id: Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
            partner_id: Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
            agency_owned_ad_account_request_id: PinterestLibIntegerFormatTypeSchema,
            business_id_to_permissions: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Array(AgencyOwnedAdAccountPermissionSchema),
              ).annotate({
                description: 'Business id to permissions mapping.',
                jsonSchemaExamples: [
                  { business_1: ['ANALYST'], business_2: ['FINANCE_MANAGER', 'ANALYST'] },
                ],
              }),
            ),
            business_request_status: Schema.optionalKey(
              AgencyOwnedAdAccountRequestStatusSchema.annotate({
                description:
                  'New status for the request. If set to PENDING, the invite will be resent.',
                jsonSchemaExamples: ['PENDING'],
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getBusinessesBusinessIdPartnersPartnerIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_type: Schema.Literals(['INTERNAL', 'EXTERNAL']).pipe(
            Schema.withDecodingDefault(Effect.succeed('INTERNAL')),
          ),
          asset_type: Schema.Literals([
            'AD_ACCOUNT',
            'PROFILE',
            'ASSET_GROUP',
            'PINNER_LIST',
            'CONVERSION_TAG',
            'CATALOG',
            'CONSUMER',
            'CONVERSION_SEGMENT',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('AD_ACCOUNT'))),
          start_index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort_by: Schema.optionalKey(AssetSortBySchema),
          sort_ascending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          search_by: Schema.optionalKey(AssetSearchBySchema),
          search_value: Schema.optionalKey(Schema.String),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(BaseBusinessAssetsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRequestsAssetsAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          asset_requests: Schema.Array(CreateAssetAccessRequestItemSchema).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAssetAccessRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnContractsContractId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contract_id: PinterestLibIntegerFormatTypeSchema,
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          client_business_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RmnBillingContractSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdRmnContractsContractIdProcess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          contract_id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          client_business_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description: 'Client business ID the user is acting on behalf of',
              jsonSchemaExamples: ['5497558851751312312'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z]{2}$/)).annotate({
              description: 'The language of the RMN contract being accepted',
              jsonSchemaExamples: ['EN'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdAllowedDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_type: PartnerTypeSchema,
          acting_business_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedDomainsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessesBusinessIdRmnPartnersPartnerIdContractsHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          partner_type: Schema.optionalKey(PartnerTypeSchema),
          client_business_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RmnBillingContractHistoryEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessesBusinessIdRmnPartnersPartnerIdInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          partner_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          brand_invite_details: Schema.optionalKey(
            BrandInviteDetailsCreateSchema.annotate({
              description:
                'Details supplied only when the Brand creates an invite to an RMN. Do not provide this object when the RMN creates an invite to a Brand.',
              jsonSchemaExamples: [{ rmn_dedicated_ad_account_id: '123456789012345678' }],
            }),
          ),
          rmn_invite_details: Schema.optionalKey(
            RmnInviteDetailsCreateSchema.annotate({
              description:
                'Details supplied only when the RMN creates an invite to a Brand. Do not provide this object when the Brand creates an invite to an RMN.',
              jsonSchemaExamples: [
                {
                  asset_id_to_permissions: [{ asset_type: 'CATALOG', asset_id: '549755885176' }],
                  domain_restrictions: ['example.com'],
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RmnPartnershipInviteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBusinessesBusinessIdSystemUsersSystemUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          system_user_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          name: Schema.String.annotate({ description: 'New system user name' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
