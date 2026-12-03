import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphActionResultPartSchema,
  MicrosoftGraphChannelCollectionResponseSchema,
  MicrosoftGraphChannelSchema,
  MicrosoftGraphChatMessageCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentSchema,
  MicrosoftGraphChatMessageSchema,
  MicrosoftGraphClonableTeamPartsSchema,
  MicrosoftGraphConversationMemberCollectionResponseSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphDriveItemSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphOfferShiftRequestCollectionResponseSchema,
  MicrosoftGraphOfferShiftRequestSchema,
  MicrosoftGraphOpenShiftChangeRequestCollectionResponseSchema,
  MicrosoftGraphOpenShiftChangeRequestSchema,
  MicrosoftGraphOpenShiftCollectionResponseSchema,
  MicrosoftGraphOpenShiftSchema,
  MicrosoftGraphProfilePhotoSchema,
  MicrosoftGraphProvisionChannelEmailResultSchema,
  MicrosoftGraphScheduleSchema,
  MicrosoftGraphSchedulingGroupCollectionResponseSchema,
  MicrosoftGraphSchedulingGroupSchema,
  MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema,
  MicrosoftGraphSharedWithChannelTeamInfoSchema,
  MicrosoftGraphShiftCollectionResponseSchema,
  MicrosoftGraphShiftSchema,
  MicrosoftGraphSwapShiftsChangeRequestCollectionResponseSchema,
  MicrosoftGraphSwapShiftsChangeRequestSchema,
  MicrosoftGraphTeamCollectionResponseSchema,
  MicrosoftGraphTeamSchema,
  MicrosoftGraphTeamVisibilityTypeSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppInstallationCollectionResponseSchema,
  MicrosoftGraphTeamsAppInstallationSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamsAsyncOperationCollectionResponseSchema,
  MicrosoftGraphTeamsAsyncOperationSchema,
  MicrosoftGraphTeamsTabCollectionResponseSchema,
  MicrosoftGraphTeamsTabSchema,
  MicrosoftGraphTeamsTemplateSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkTagCollectionResponseSchema,
  MicrosoftGraphTeamworkTagMemberCollectionResponseSchema,
  MicrosoftGraphTeamworkTagMemberSchema,
  MicrosoftGraphTeamworkTagSchema,
  MicrosoftGraphTimeOffCollectionResponseSchema,
  MicrosoftGraphTimeOffReasonCollectionResponseSchema,
  MicrosoftGraphTimeOffReasonSchema,
  MicrosoftGraphTimeOffRequestCollectionResponseSchema,
  MicrosoftGraphTimeOffRequestSchema,
  MicrosoftGraphTimeOffSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'classification',
              'classification desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'funSettings',
              'funSettings desc',
              'guestSettings',
              'guestSettings desc',
              'internalId',
              'internalId desc',
              'isArchived',
              'isArchived desc',
              'memberSettings',
              'memberSettings desc',
              'messagingSettings',
              'messagingSettings desc',
              'specialization',
              'specialization desc',
              'summary',
              'summary desc',
              'tenantId',
              'tenantId desc',
              'visibility',
              'visibility desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'funSettings',
              'guestSettings',
              'internalId',
              'isArchived',
              'memberSettings',
              'messagingSettings',
              'specialization',
              'summary',
              'tenantId',
              'visibility',
              'webUrl',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(MicrosoftGraphTeamSchema)
    .output(MicrosoftGraphTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'funSettings',
              'guestSettings',
              'internalId',
              'isArchived',
              'memberSettings',
              'messagingSettings',
              'specialization',
              'summary',
              'tenantId',
              'visibility',
              'webUrl',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure.input(z.object({ 'team-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamId: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTeamSchema }))
    .output(MicrosoftGraphTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannels: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'email',
              'email desc',
              'isFavoriteByDefault',
              'isFavoriteByDefault desc',
              'membershipType',
              'membershipType desc',
              'tenantId',
              'tenantId desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsChannelId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannels: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'email',
              'email desc',
              'isFavoriteByDefault',
              'isFavoriteByDefault desc',
              'membershipType',
              'membershipType desc',
              'tenantId',
              'tenantId desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannels: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        body: MicrosoftGraphChannelSchema,
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolder: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'roles',
              'roles desc',
              'visibleHistoryStartDateTime',
              'visibleHistoryStartDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        values: z
          .array(z.union([MicrosoftGraphConversationMemberSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphActionResultPartSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'conversationMember-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'conversationMember-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'conversationMember-id': z.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      z.object({ 'team-id': z.string(), 'channel-id': z.string(), 'chatMessage-id': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'contentBytes',
              'contentBytes desc',
              'contentType',
              'contentType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'contentBytes', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessageHostedContent-id': z.string(),
          $select: z
            .array(z.enum(['id', 'contentBytes', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessageHostedContent-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessageHostedContent-id': z.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(
      z.object({ 'team-id': z.string(), 'channel-id': z.string(), 'chatMessage-id': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      z.object({ 'team-id': z.string(), 'channel-id': z.string(), 'chatMessage-id': z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'contentBytes', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
          $select: z
            .array(z.enum(['id', 'contentBytes', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          userId: z.string().nullable().exactOptional(),
          tenantId: z.string().nullable().exactOptional(),
          userPrincipalName: z.string().nullable().exactOptional(),
        }),
      )
      .output(z.object({ value: z.boolean().default(false).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string() }))
    .output(z.union([MicrosoftGraphProvisionChannelEmailResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'tenantId',
              'tenantId desc',
              'isHostTeam',
              'isHostTeam desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'sharedWithChannelTeamInfo-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'sharedWithChannelTeamInfo-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'sharedWithChannelTeamInfo-id': z.string(),
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'sharedWithChannelTeamInfo-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'sharedWithChannelTeamInfo-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'channel-id': z.string(),
          'sharedWithChannelTeamInfo-id': z.string(),
          'conversationMember-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphConversationMemberSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'configuration',
              'configuration desc',
              'displayName',
              'displayName desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'teamsTab-id': z.string(),
        $select: z
          .array(z.enum(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'channel-id': z.string(), 'teamsTab-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'teamsTab-id': z.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        'teamsTab-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdGroup: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'assignedLabels',
              'assignedLicenses',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'expirationDateTime',
              'groupTypes',
              'hasMembersWithLicenseErrors',
              'isAssignableToRole',
              'licenseProcessingState',
              'mail',
              'mailEnabled',
              'mailNickname',
              'membershipRule',
              'membershipRuleProcessingState',
              'onPremisesDomainName',
              'onPremisesLastSyncDateTime',
              'onPremisesNetBiosName',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'preferredDataLocation',
              'preferredLanguage',
              'proxyAddresses',
              'renewedDateTime',
              'securityEnabled',
              'securityIdentifier',
              'theme',
              'visibility',
              'allowExternalSenders',
              'autoSubscribeNewMembers',
              'hideFromAddressLists',
              'hideFromOutlookClients',
              'isSubscribedByMail',
              'unseenCount',
              'isArchived',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannels: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'email',
              'email desc',
              'isFavoriteByDefault',
              'isFavoriteByDefault desc',
              'membershipType',
              'membershipType desc',
              'tenantId',
              'tenantId desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsChannelId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'channel-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledApps: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledApps: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTeamsAppInstallationSchema }))
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp', 'teamsAppDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'teamsAppInstallation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        body: MicrosoftGraphTeamsAppInstallationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(z.object({ 'team-id': z.string(), 'teamsAppInstallation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsAppInstallation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'publishingState',
              'shortDescription',
              'teamsAppId',
              'version',
              'bot',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'bot']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'roles',
              'roles desc',
              'visibleHistoryStartDateTime',
              'visibleHistoryStartDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembers: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        values: z
          .array(z.union([MicrosoftGraphConversationMemberSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphActionResultPartSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'conversationMember-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'conversationMember-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'conversationMember-id': z.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphArchive: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        shouldSetSpoSiteReadOnlyForMembers: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphClone: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        classification: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        displayName: z.string().nullable().exactOptional(),
        mailNickname: z.string().nullable().exactOptional(),
        partsToClone: MicrosoftGraphClonableTeamPartsSchema.exactOptional(),
        visibility: MicrosoftGraphTeamVisibilityTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphCompleteMigration: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        activityType: z.string().nullable().exactOptional(),
        chainId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        previewText: z
          .union([MicrosoftGraphItemBodySchema, z.object({}).nullable()])
          .exactOptional(),
        recipient: z
          .union([MicrosoftGraphTeamworkNotificationRecipientSchema, z.object({}).nullable()])
          .exactOptional(),
        templateParameters: z
          .array(z.union([MicrosoftGraphKeyValuePairSchema, z.object({}).nullable()]))
          .exactOptional(),
        topic: z
          .union([MicrosoftGraphTeamworkActivityTopicSchema, z.object({}).nullable()])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphUnarchive: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperations: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attemptsCount',
              'attemptsCount desc',
              'createdDateTime',
              'createdDateTime desc',
              'error',
              'error desc',
              'lastActionDateTime',
              'lastActionDateTime desc',
              'operationType',
              'operationType desc',
              'status',
              'status desc',
              'targetResourceId',
              'targetResourceId desc',
              'targetResourceLocation',
              'targetResourceLocation desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attemptsCount',
              'createdDateTime',
              'error',
              'lastActionDateTime',
              'operationType',
              'status',
              'targetResourceId',
              'targetResourceLocation',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdOperations: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTeamsAsyncOperationSchema }))
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsAsyncOperation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'attemptsCount',
              'createdDateTime',
              'error',
              'lastActionDateTime',
              'operationType',
              'status',
              'targetResourceId',
              'targetResourceLocation',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'teamsAsyncOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsAsyncOperation-id': z.string(),
        body: MicrosoftGraphTeamsAsyncOperationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhoto: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(z.enum(['id', 'height', 'width']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphProfilePhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPhoto: t.procedure.input(z.object({ 'team-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamIdPhoto: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphProfilePhotoSchema }))
    .output(MicrosoftGraphProfilePhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhotoValue: t.procedure.input(z.object({ 'team-id': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTeamsTeamIdPhotoValue: t.procedure.input(z.object({ 'team-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamIdPrimaryChannel: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'email',
              'isFavoriteByDefault',
              'membershipType',
              'tenantId',
              'webUrl',
              'filesFolder',
              'members',
              'messages',
              'sharedWithTeams',
              'tabs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannel: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannel: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolder: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'eTag',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'name',
              'parentReference',
              'webUrl',
              'audio',
              'bundle',
              'content',
              'cTag',
              'deleted',
              'file',
              'fileSystemInfo',
              'folder',
              'image',
              'location',
              'malware',
              'package',
              'pendingOperations',
              'photo',
              'publication',
              'remoteItem',
              'root',
              'searchResult',
              'shared',
              'sharepointIds',
              'size',
              'specialFolder',
              'video',
              'webDavUrl',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'createdByUser',
              'lastModifiedByUser',
              'workbook',
              'analytics',
              'children',
              'listItem',
              'permissions',
              'subscriptions',
              'thumbnails',
              'versions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'roles',
              'roles desc',
              'visibleHistoryStartDateTime',
              'visibleHistoryStartDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        values: z
          .array(z.union([MicrosoftGraphConversationMemberSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphActionResultPartSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'conversationMember-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'conversationMember-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'conversationMember-id': z.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphChatMessageSchema }))
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'chatMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'contentBytes',
              'contentBytes desc',
              'contentType',
              'contentType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'contentBytes', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessageHostedContent-id': z.string(),
          $select: z
            .array(z.enum(['id', 'contentBytes', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessageHostedContent-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessageHostedContent-id': z.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(z.object({ 'team-id': z.string(), 'chatMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(z.object({ 'team-id': z.string(), 'chatMessage-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'attachments',
              'attachments desc',
              'body',
              'body desc',
              'channelIdentity',
              'channelIdentity desc',
              'chatId',
              'chatId desc',
              'createdDateTime',
              'createdDateTime desc',
              'deletedDateTime',
              'deletedDateTime desc',
              'etag',
              'etag desc',
              'eventDetail',
              'eventDetail desc',
              'from',
              'from desc',
              'importance',
              'importance desc',
              'lastEditedDateTime',
              'lastEditedDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'locale',
              'locale desc',
              'mentions',
              'mentions desc',
              'messageType',
              'messageType desc',
              'policyViolation',
              'policyViolation desc',
              'reactions',
              'reactions desc',
              'replyToId',
              'replyToId desc',
              'subject',
              'subject desc',
              'summary',
              'summary desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphChatMessageSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'attachments',
              'body',
              'channelIdentity',
              'chatId',
              'createdDateTime',
              'deletedDateTime',
              'etag',
              'eventDetail',
              'from',
              'importance',
              'lastEditedDateTime',
              'lastModifiedDateTime',
              'locale',
              'mentions',
              'messageType',
              'policyViolation',
              'reactions',
              'replyToId',
              'subject',
              'summary',
              'webUrl',
              'hostedContents',
              'replies',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'hostedContents', 'replies']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'contentBytes',
              'contentBytes desc',
              'contentType',
              'contentType desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'contentBytes', 'contentType']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'chatMessage-id': z.string(),
        'chatMessage-id1': z.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
          $select: z
            .array(z.enum(['id', 'contentBytes', 'contentType']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
          'chatMessageHostedContent-id': z.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'chatMessage-id': z.string(),
          'chatMessage-id1': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          userId: z.string().nullable().exactOptional(),
          tenantId: z.string().nullable().exactOptional(),
          userPrincipalName: z.string().nullable().exactOptional(),
        }),
      )
      .output(z.object({ value: z.boolean().default(false).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .output(z.union([MicrosoftGraphProvisionChannelEmailResultSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail: t.procedure
    .input(z.object({ 'team-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'tenantId',
              'tenantId desc',
              'isHostTeam',
              'isHostTeam desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphSharedWithChannelTeamInfoSchema }))
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'sharedWithChannelTeamInfo-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'team', 'allowedMembers']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'sharedWithChannelTeamInfo-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'sharedWithChannelTeamInfo-id': z.string(),
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'sharedWithChannelTeamInfo-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'roles',
              'roles desc',
              'visibleHistoryStartDateTime',
              'visibleHistoryStartDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'sharedWithChannelTeamInfo-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        z.object({
          'team-id': z.string(),
          'sharedWithChannelTeamInfo-id': z.string(),
          'conversationMember-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphConversationMemberSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'configuration',
              'configuration desc',
              'displayName',
              'displayName desc',
              'webUrl',
              'webUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTeamsTabSchema }))
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsTab-id': z.string(),
        $select: z
          .array(z.enum(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApp']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'teamsTab-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsTab-id': z.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamsTab-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedule: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'enabled',
              'offerShiftRequestsEnabled',
              'openShiftsEnabled',
              'provisionStatus',
              'provisionStatusCode',
              'swapShiftsRequestsEnabled',
              'timeClockEnabled',
              'timeOffRequestsEnabled',
              'timeZone',
              'workforceIntegrationIds',
              'offerShiftRequests',
              'openShiftChangeRequests',
              'openShifts',
              'schedulingGroups',
              'shifts',
              'swapShiftsChangeRequests',
              'timeOffReasons',
              'timeOffRequests',
              'timesOff',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'offerShiftRequests',
              'openShiftChangeRequests',
              'openShifts',
              'schedulingGroups',
              'shifts',
              'swapShiftsChangeRequests',
              'timeOffReasons',
              'timeOffRequests',
              'timesOff',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdSchedule: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphScheduleSchema }))
    .output(MicrosoftGraphScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedule: t.procedure.input(z.object({ 'team-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeamsTeamIdScheduleMicrosoftGraphShare: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        endDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
        notifyTeam: z.boolean().nullable().default(false).exactOptional(),
        startDateTime: z.iso
          .datetime({ offset: true })
          .regex(
            /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
          )
          .nullable()
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'recipientActionDateTime',
              'recipientActionDateTime desc',
              'recipientActionMessage',
              'recipientActionMessage desc',
              'recipientUserId',
              'recipientUserId desc',
              'senderShiftId',
              'senderShiftId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphOfferShiftRequestSchema }))
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'offerShiftRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'offerShiftRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'offerShiftRequest-id': z.string(),
        body: MicrosoftGraphOfferShiftRequestSchema,
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'openShiftId',
              'openShiftId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'openShiftId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphOpenShiftChangeRequestSchema }))
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'openShiftChangeRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'openShiftId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'openShiftChangeRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'openShiftChangeRequest-id': z.string(),
        body: MicrosoftGraphOpenShiftChangeRequestSchema,
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'draftOpenShift',
              'draftOpenShift desc',
              'schedulingGroupId',
              'schedulingGroupId desc',
              'sharedOpenShift',
              'sharedOpenShift desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftOpenShift',
              'schedulingGroupId',
              'sharedOpenShift',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOpenShiftCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphOpenShiftSchema }))
    .output(MicrosoftGraphOpenShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'openShift-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftOpenShift',
              'schedulingGroupId',
              'sharedOpenShift',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOpenShiftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'openShift-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'openShift-id': z.string(),
        body: MicrosoftGraphOpenShiftSchema,
      }),
    )
    .output(MicrosoftGraphOpenShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'displayName',
              'displayName desc',
              'isActive',
              'isActive desc',
              'userIds',
              'userIds desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'isActive',
              'userIds',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSchedulingGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphSchedulingGroupSchema }))
    .output(MicrosoftGraphSchedulingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'schedulingGroup-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'isActive',
              'userIds',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSchedulingGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'schedulingGroup-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'schedulingGroup-id': z.string(),
        body: MicrosoftGraphSchedulingGroupSchema,
      }),
    )
    .output(MicrosoftGraphSchedulingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShifts: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'draftShift',
              'draftShift desc',
              'schedulingGroupId',
              'schedulingGroupId desc',
              'sharedShift',
              'sharedShift desc',
              'userId',
              'userId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftShift',
              'schedulingGroupId',
              'sharedShift',
              'userId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphShiftCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleShifts: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphShiftSchema }))
    .output(MicrosoftGraphShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'shift-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftShift',
              'schedulingGroupId',
              'sharedShift',
              'userId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphShiftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'shift-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      z.object({ 'team-id': z.string(), 'shift-id': z.string(), body: MicrosoftGraphShiftSchema }),
    )
    .output(MicrosoftGraphShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'recipientActionDateTime',
              'recipientActionDateTime desc',
              'recipientActionMessage',
              'recipientActionMessage desc',
              'recipientUserId',
              'recipientUserId desc',
              'senderShiftId',
              'senderShiftId desc',
              'recipientShiftId',
              'recipientShiftId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
              'recipientShiftId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphSwapShiftsChangeRequestSchema }))
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'swapShiftsChangeRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'recipientActionDateTime',
              'recipientActionMessage',
              'recipientUserId',
              'senderShiftId',
              'recipientShiftId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'swapShiftsChangeRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'swapShiftsChangeRequest-id': z.string(),
        body: MicrosoftGraphSwapShiftsChangeRequestSchema,
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'displayName',
              'displayName desc',
              'iconType',
              'iconType desc',
              'isActive',
              'isActive desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'iconType',
              'isActive',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTimeOffReasonCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTimeOffReasonSchema }))
    .output(MicrosoftGraphTimeOffReasonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'timeOffReason-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'displayName',
              'iconType',
              'isActive',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTimeOffReasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'timeOffReason-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'timeOffReason-id': z.string(),
        body: MicrosoftGraphTimeOffReasonSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffReasonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'assignedTo',
              'assignedTo desc',
              'managerActionDateTime',
              'managerActionDateTime desc',
              'managerActionMessage',
              'managerActionMessage desc',
              'managerUserId',
              'managerUserId desc',
              'senderDateTime',
              'senderDateTime desc',
              'senderMessage',
              'senderMessage desc',
              'senderUserId',
              'senderUserId desc',
              'state',
              'state desc',
              'endDateTime',
              'endDateTime desc',
              'startDateTime',
              'startDateTime desc',
              'timeOffReasonId',
              'timeOffReasonId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'endDateTime',
              'startDateTime',
              'timeOffReasonId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTimeOffRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTimeOffRequestSchema }))
    .output(MicrosoftGraphTimeOffRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'timeOffRequest-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'assignedTo',
              'managerActionDateTime',
              'managerActionMessage',
              'managerUserId',
              'senderDateTime',
              'senderMessage',
              'senderUserId',
              'state',
              'endDateTime',
              'startDateTime',
              'timeOffReasonId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTimeOffRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'timeOffRequest-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'timeOffRequest-id': z.string(),
        body: MicrosoftGraphTimeOffRequestSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOff: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'draftTimeOff',
              'draftTimeOff desc',
              'sharedTimeOff',
              'sharedTimeOff desc',
              'userId',
              'userId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftTimeOff',
              'sharedTimeOff',
              'userId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTimeOffCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimesOff: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTimeOffSchema }))
    .output(MicrosoftGraphTimeOffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'timeOff-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'draftTimeOff',
              'sharedTimeOff',
              'userId',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTimeOffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'timeOff-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'timeOff-id': z.string(),
        body: MicrosoftGraphTimeOffSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTags: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'memberCount',
              'memberCount desc',
              'tagType',
              'tagType desc',
              'teamId',
              'teamId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'memberCount',
              'tagType',
              'teamId',
              'members',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamworkTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTags: t.procedure
    .input(z.object({ 'team-id': z.string(), body: MicrosoftGraphTeamworkTagSchema }))
    .output(MicrosoftGraphTeamworkTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'memberCount',
              'tagType',
              'teamId',
              'members',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamworkTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(z.object({ 'team-id': z.string(), 'teamworkTag-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        body: MicrosoftGraphTeamworkTagSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'tenantId',
              'tenantId desc',
              'userId',
              'userId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'userId']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        body: MicrosoftGraphTeamworkTagMemberSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersCount: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        'teamworkTagMember-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'tenantId', 'userId']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        'teamworkTagMember-id': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        'teamworkTag-id': z.string(),
        'teamworkTagMember-id': z.string(),
        body: MicrosoftGraphTeamworkTagMemberSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTemplate: t.procedure
    .input(
      z.object({
        'team-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
