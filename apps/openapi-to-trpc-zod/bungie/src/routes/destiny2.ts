import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigClanBannerClanBannerSourceSchema,
  DestinyAdvancedAwaAuthorizationResultSchema,
  DestinyAdvancedAwaInitializeResponseSchema,
  DestinyAdvancedAwaPermissionRequestedSchema,
  DestinyAdvancedAwaUserResponseSchema,
  DestinyConfigDestinyManifestSchema,
  DestinyDefinitionsDestinyDefinitionSchema,
  DestinyDefinitionsDestinyEntitySearchResultSchema,
  DestinyDestinyEquipItemResultsSchema,
  DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
  DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
  DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
  DestinyHistoricalStatsDestinyClanAggregateStatSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
  DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
  DestinyHistoricalStatsDestinyLeaderboardSchema,
  DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
  DestinyMilestonesDestinyMilestoneContentSchema,
  DestinyMilestonesDestinyMilestoneSchema,
  DestinyMilestonesDestinyPublicMilestoneSchema,
  DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema,
  DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema,
  DestinyRequestsActionsDestinyItemActionRequestSchema,
  DestinyRequestsActionsDestinyItemSetActionRequestSchema,
  DestinyRequestsActionsDestinyItemStateRequestSchema,
  DestinyRequestsActionsDestinyLoadoutActionRequestSchema,
  DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema,
  DestinyRequestsActionsDestinyPostmasterTransferRequestSchema,
  DestinyRequestsDestinyItemTransferRequestSchema,
  DestinyResponsesDestinyCharacterResponseSchema,
  DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
  DestinyResponsesDestinyItemChangeResponseSchema,
  DestinyResponsesDestinyItemResponseSchema,
  DestinyResponsesDestinyLinkedProfilesResponseSchema,
  DestinyResponsesDestinyProfileResponseSchema,
  DestinyResponsesDestinyPublicVendorsResponseSchema,
  DestinyResponsesDestinyVendorResponseSchema,
  DestinyResponsesDestinyVendorsResponseSchema,
  UserUserInfoCardSchema,
} from '../components'

const t = initTRPC.create()

export const Destiny2Router = t.router({
  getDestiny2Manifest: t.procedure
    .output(
      z.object({
        Response: DestinyConfigDestinyManifestSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2ManifestEntityTypeHashIdentifier: t.procedure
    .input(z.object({ entityType: z.string(), hashIdentifier: z.uint32() }))
    .output(
      z.object({
        Response: DestinyDefinitionsDestinyDefinitionSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2SearchDestinyPlayerByBungieNameMembershipType: t.procedure
    .input(
      z.object({
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
        displayName: z.string().exactOptional(),
        displayNameCode: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z.array(UserUserInfoCardSchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileMembershipIdLinkedProfiles: t.procedure
    .input(
      z.object({
        getAllMemberships: z.boolean().exactOptional(),
        membershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: DestinyResponsesDestinyLinkedProfilesResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileDestinyMembershipId: t.procedure
    .input(
      z.object({
        components: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              }),
          )
          .exactOptional(),
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: DestinyResponsesDestinyProfileResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterId: t.procedure
    .input(
      z.object({
        characterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        components: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              }),
          )
          .exactOptional(),
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: DestinyResponsesDestinyCharacterResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2ClanGroupIdWeeklyRewardState: t.procedure
    .input(
      z.object({
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        Response: DestinyMilestonesDestinyMilestoneSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2ClanClanBannerDictionary: t.procedure
    .output(
      z.object({
        Response: ConfigClanBannerClanBannerSourceSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceId: t.procedure
    .input(
      z.object({
        components: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              }),
          )
          .exactOptional(),
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        itemInstanceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: DestinyResponsesDestinyItemResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendors: t.procedure
    .input(
      z.object({
        characterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        components: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              }),
          )
          .exactOptional(),
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        filter: z
          .int32()
          .meta({ description: 'Indicates the type of filter to apply to Vendor results.' })
          .exactOptional(),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: DestinyResponsesDestinyVendorsResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHash:
    t.procedure
      .input(
        z.object({
          characterId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          components: z
            .array(
              z
                .int32()
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            )
            .exactOptional(),
          destinyMembershipId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          membershipType: z
            .int32()
            .meta({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
          vendorHash: z.uint32(),
        }),
      )
      .output(
        z.object({
          Response: DestinyResponsesDestinyVendorResponseSchema.exactOptional(),
          ErrorCode: z.int32().exactOptional(),
          ThrottleSeconds: z.int32().exactOptional(),
          ErrorStatus: z.string().exactOptional(),
          Message: z.string().exactOptional(),
          MessageData: z.record(z.string(), z.string()).exactOptional(),
          DetailedErrorTrace: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDestiny2Vendors: t.procedure
    .input(
      z.object({
        components: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: DestinyResponsesDestinyPublicVendorsResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHash:
    t.procedure
      .input(
        z.object({
          characterId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          collectiblePresentationNodeHash: z.uint32(),
          components: z
            .array(
              z
                .int32()
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            )
            .exactOptional(),
          destinyMembershipId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          membershipType: z
            .int32()
            .meta({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      )
      .output(
        z.object({
          Response: DestinyResponsesDestinyCollectibleNodeDetailResponseSchema.exactOptional(),
          ErrorCode: z.int32().exactOptional(),
          ThrottleSeconds: z.int32().exactOptional(),
          ErrorStatus: z.string().exactOptional(),
          Message: z.string().exactOptional(),
          MessageData: z.record(z.string(), z.string()).exactOptional(),
          DetailedErrorTrace: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDestiny2ActionsItemsTransferItem: t.procedure
    .input(DestinyRequestsDestinyItemTransferRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsPullFromPostmaster: t.procedure
    .input(DestinyRequestsActionsDestinyPostmasterTransferRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsEquipItem: t.procedure
    .input(DestinyRequestsActionsDestinyItemActionRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsEquipItems: t.procedure
    .input(DestinyRequestsActionsDestinyItemSetActionRequestSchema)
    .output(
      z.object({
        Response: DestinyDestinyEquipItemResultsSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsLoadoutsEquipLoadout: t.procedure
    .input(DestinyRequestsActionsDestinyLoadoutActionRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsLoadoutsSnapshotLoadout: t.procedure
    .input(DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsLoadoutsUpdateLoadoutIdentifiers: t.procedure
    .input(DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsLoadoutsClearLoadout: t.procedure
    .input(DestinyRequestsActionsDestinyLoadoutActionRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsSetLockState: t.procedure
    .input(DestinyRequestsActionsDestinyItemStateRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsSetTrackedState: t.procedure
    .input(DestinyRequestsActionsDestinyItemStateRequestSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsInsertSocketPlug: t.procedure
    .input(DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema)
    .output(
      z.object({
        Response: DestinyResponsesDestinyItemChangeResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2ActionsItemsInsertSocketPlugFree: t.procedure
    .input(DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema)
    .output(
      z.object({
        Response: DestinyResponsesDestinyItemChangeResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2StatsPostGameCarnageReportActivityId: t.procedure
    .input(
      z.object({
        activityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        Response: DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2StatsPostGameCarnageReportActivityIdReport: t.procedure
    .input(
      z.object({
        activityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        reasonCategoryHashes: z
          .array(z.uint32())
          .meta({
            description:
              "So you've decided to report someone instead of cursing them and their descendants. Well, okay then. This is the category or categorie(s) of infractions for which you are reporting the user. These are hash identifiers that map to DestinyReportReasonCategoryDefinition entries.",
          })
          .exactOptional(),
        reasonHashes: z
          .array(z.uint32())
          .meta({
            description:
              'If applicable, provide a more specific reason(s) within the general category of problems provided by the reasonHash. This is also an identifier for a reason. All reasonHashes provided must be children of at least one the reasonCategoryHashes provided.',
          })
          .exactOptional(),
        offendingCharacterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Within the PGCR provided when calling the Reporting endpoint, this should be the character ID of the user that you thought was violating terms of use. They must exist in the PGCR provided.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2StatsDefinition: t.procedure
    .output(
      z.object({
        Response: z
          .record(
            z.string(),
            DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
          )
          .exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2StatsLeaderboardsClansGroupId: t.procedure
    .input(
      z.object({
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        maxtop: z.int32().exactOptional(),
        modes: z.string().exactOptional(),
        statid: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z
          .record(z.string(), z.record(z.string(), DestinyHistoricalStatsDestinyLeaderboardSchema))
          .exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2StatsAggregateClanStatsGroupId: t.procedure
    .input(
      z.object({
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        modes: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z.array(DestinyHistoricalStatsDestinyClanAggregateStatSchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboards: t.procedure
    .input(
      z.object({
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        maxtop: z.int32().exactOptional(),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
        modes: z.string().exactOptional(),
        statid: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z
          .record(z.string(), z.record(z.string(), DestinyHistoricalStatsDestinyLeaderboardSchema))
          .exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterId: t.procedure
    .input(
      z.object({
        characterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        maxtop: z.int32().exactOptional(),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
        modes: z.string().exactOptional(),
        statid: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z
          .record(z.string(), z.record(z.string(), DestinyHistoricalStatsDestinyLeaderboardSchema))
          .exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2ArmorySearchTypeSearchTerm: t.procedure
    .input(z.object({ page: z.int32().exactOptional(), searchTerm: z.string(), type: z.string() }))
    .output(
      z.object({
        Response: DestinyDefinitionsDestinyEntitySearchResultSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStats: t.procedure
    .input(
      z.object({
        characterId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dayend: z.iso.datetime({ offset: true }).exactOptional(),
        daystart: z.iso.datetime({ offset: true }).exactOptional(),
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        groups: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              }),
          )
          .exactOptional(),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
        modes: z
          .array(
            z
              .int32()
              .meta({
                description:
                  "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
              }),
          )
          .exactOptional(),
        periodType: z.int32().exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: z
          .record(z.string(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema)
          .exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeAccountDestinyMembershipIdStats: t.procedure
    .input(
      z.object({
        destinyMembershipId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        groups: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              }),
          )
          .exactOptional(),
        membershipType: z
          .int32()
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    )
    .output(
      z.object({
        Response: DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivities:
    t.procedure
      .input(
        z.object({
          characterId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          count: z.int32().exactOptional(),
          destinyMembershipId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          membershipType: z
            .int32()
            .meta({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
          mode: z
            .int32()
            .meta({
              description:
                "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
            })
            .exactOptional(),
          page: z.int32().exactOptional(),
        }),
      )
      .output(
        z.object({
          Response: DestinyHistoricalStatsDestinyActivityHistoryResultsSchema.exactOptional(),
          ErrorCode: z.int32().exactOptional(),
          ThrottleSeconds: z.int32().exactOptional(),
          ErrorStatus: z.string().exactOptional(),
          Message: z.string().exactOptional(),
          MessageData: z.record(z.string(), z.string()).exactOptional(),
          DetailedErrorTrace: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeapons:
    t.procedure
      .input(
        z.object({
          characterId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          destinyMembershipId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          membershipType: z
            .int32()
            .meta({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      )
      .output(
        z.object({
          Response: DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema.exactOptional(),
          ErrorCode: z.int32().exactOptional(),
          ThrottleSeconds: z.int32().exactOptional(),
          ErrorStatus: z.string().exactOptional(),
          Message: z.string().exactOptional(),
          MessageData: z.record(z.string(), z.string()).exactOptional(),
          DetailedErrorTrace: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStats:
    t.procedure
      .input(
        z.object({
          characterId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          destinyMembershipId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          membershipType: z
            .int32()
            .meta({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      )
      .output(
        z.object({
          Response: DestinyHistoricalStatsDestinyAggregateActivityResultsSchema.exactOptional(),
          ErrorCode: z.int32().exactOptional(),
          ThrottleSeconds: z.int32().exactOptional(),
          ErrorStatus: z.string().exactOptional(),
          Message: z.string().exactOptional(),
          MessageData: z.record(z.string(), z.string()).exactOptional(),
          DetailedErrorTrace: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDestiny2MilestonesMilestoneHashContent: t.procedure
    .input(z.object({ milestoneHash: z.uint32() }))
    .output(
      z.object({
        Response: DestinyMilestonesDestinyMilestoneContentSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2Milestones: t.procedure
    .output(
      z.object({
        Response: z
          .record(z.string(), DestinyMilestonesDestinyPublicMilestoneSchema)
          .exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2AwaInitialize: t.procedure
    .input(DestinyAdvancedAwaPermissionRequestedSchema)
    .output(
      z.object({
        Response: DestinyAdvancedAwaInitializeResponseSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestiny2AwaAwaProvideAuthorizationResult: t.procedure
    .input(DestinyAdvancedAwaUserResponseSchema)
    .output(
      z.object({
        Response: z.int32().exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestiny2AwaGetActionTokenCorrelationId: t.procedure
    .input(z.object({ correlationId: z.string() }))
    .output(
      z.object({
        Response: DestinyAdvancedAwaAuthorizationResultSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
