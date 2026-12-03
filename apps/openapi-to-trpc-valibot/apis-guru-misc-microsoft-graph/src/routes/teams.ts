import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure.input(v.object({ 'team-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamId: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTeamSchema }))
    .output(MicrosoftGraphTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannels: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsChannelId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannels: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannels: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        body: MicrosoftGraphChannelSchema,
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolder: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        values: v.optional(
          v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphActionResultPartSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'conversationMember-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'conversationMember-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'conversationMember-id': v.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessageHostedContent-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessageHostedContent-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessageHostedContent-id': v.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(
      v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'chatMessage-id': v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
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
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'contentBytes',
                  'contentBytes desc',
                  'contentType',
                  'contentType desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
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
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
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
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          userId: v.optional(v.nullable(v.string())),
          tenantId: v.optional(v.nullable(v.string())),
          userPrincipalName: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.object({ value: v.optional(v.boolean(), false) }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
    .output(v.union([MicrosoftGraphProvisionChannelEmailResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
                'isHostTeam',
                'isHostTeam desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'team', 'allowedMembers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'team', 'allowedMembers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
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
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'sharedWithChannelTeamInfo-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'roles',
                  'roles desc',
                  'visibleHistoryStartDateTime',
                  'visibleHistoryStartDateTime desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'sharedWithChannelTeamInfo-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'channel-id': v.string(),
          'sharedWithChannelTeamInfo-id': v.string(),
          'conversationMember-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphConversationMemberSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'configuration',
                'configuration desc',
                'displayName',
                'displayName desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'teamsTab-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'channel-id': v.string(), 'teamsTab-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'teamsTab-id': v.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        'teamsTab-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdGroup: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannels: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsChannelId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'channel-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledApps: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'id desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledApps: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTeamsAppInstallationSchema }))
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp', 'teamsAppDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'teamsAppInstallation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        body: MicrosoftGraphTeamsAppInstallationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppInstallationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(v.object({ 'team-id': v.string(), 'teamsAppInstallation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsAppInstallation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'bot'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembers: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        values: v.optional(
          v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphActionResultPartSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'conversationMember-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'conversationMember-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'conversationMember-id': v.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphArchive: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        shouldSetSpoSiteReadOnlyForMembers: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphClone: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        classification: v.optional(v.nullable(v.string())),
        description: v.optional(v.nullable(v.string())),
        displayName: v.optional(v.nullable(v.string())),
        mailNickname: v.optional(v.nullable(v.string())),
        partsToClone: v.optional(MicrosoftGraphClonableTeamPartsSchema),
        visibility: v.optional(MicrosoftGraphTeamVisibilityTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphCompleteMigration: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        activityType: v.optional(v.nullable(v.string())),
        chainId: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        previewText: v.optional(v.union([MicrosoftGraphItemBodySchema, v.nullable(v.object({}))])),
        recipient: v.optional(
          v.union([MicrosoftGraphTeamworkNotificationRecipientSchema, v.nullable(v.object({}))]),
        ),
        templateParameters: v.optional(
          v.array(v.union([MicrosoftGraphKeyValuePairSchema, v.nullable(v.object({}))])),
        ),
        topic: v.optional(
          v.union([MicrosoftGraphTeamworkActivityTopicSchema, v.nullable(v.object({}))]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphUnarchive: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperations: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdOperations: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTeamsAsyncOperationSchema }))
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsAsyncOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'teamsAsyncOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsAsyncOperation-id': v.string(),
        body: MicrosoftGraphTeamsAsyncOperationSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAsyncOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhoto: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'height', 'width'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphProfilePhotoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPhoto: t.procedure.input(v.object({ 'team-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTeamsTeamIdPhoto: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphProfilePhotoSchema }))
    .output(MicrosoftGraphProfilePhotoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhotoValue: t.procedure.input(v.object({ 'team-id': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTeamsTeamIdPhotoValue: t.procedure.input(v.object({ 'team-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamIdPrimaryChannel: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist(['*', 'filesFolder', 'members', 'messages', 'sharedWithTeams', 'tabs']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannel: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannel: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphChannelSchema }))
    .output(MicrosoftGraphChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolder: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDriveItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphConversationMemberSchema }))
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        values: v.optional(
          v.array(v.union([MicrosoftGraphConversationMemberSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([MicrosoftGraphActionResultPartSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'conversationMember-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'conversationMember-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'conversationMember-id': v.string(),
        body: MicrosoftGraphConversationMemberSchema,
      }),
    )
    .output(MicrosoftGraphConversationMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphChatMessageSchema }))
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageHostedContentSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessageHostedContent-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessageHostedContent-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessageHostedContent-id': v.string(),
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(v.object({ 'team-id': v.string(), 'chatMessage-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseDeltaFunctionResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphChatMessageSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'hostedContents', 'replies'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        body: MicrosoftGraphChatMessageSchema,
      }),
    )
    .output(MicrosoftGraphChatMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'chatMessage-id': v.string(),
        'chatMessage-id1': v.string(),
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
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'contentBytes', 'contentType'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphChatMessageHostedContentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
          'chatMessageHostedContent-id': v.string(),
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
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'chatMessage-id': v.string(),
          'chatMessage-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          userId: v.optional(v.nullable(v.string())),
          tenantId: v.optional(v.nullable(v.string())),
          userPrincipalName: v.optional(v.nullable(v.string())),
        }),
      )
      .output(v.object({ value: v.optional(v.boolean(), false) }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .output(v.union([MicrosoftGraphProvisionChannelEmailResultSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail: t.procedure
    .input(v.object({ 'team-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
                'isHostTeam',
                'isHostTeam desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'team', 'allowedMembers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphSharedWithChannelTeamInfoSchema }))
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'displayName', 'tenantId', 'isHostTeam', 'team', 'allowedMembers']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'team', 'allowedMembers'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'sharedWithChannelTeamInfo-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
        body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
      }),
    )
    .output(MicrosoftGraphSharedWithChannelTeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'sharedWithChannelTeamInfo-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphConversationMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'sharedWithChannelTeamInfo-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        v.object({
          'team-id': v.string(),
          'sharedWithChannelTeamInfo-id': v.string(),
          'conversationMember-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphConversationMemberSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'configuration',
                'configuration desc',
                'displayName',
                'displayName desc',
                'webUrl',
                'webUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTabCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTeamsTabSchema }))
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsTab-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'teamsApp'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'teamsTab-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsTab-id': v.string(),
        body: MicrosoftGraphTeamsTabSchema,
      }),
    )
    .output(MicrosoftGraphTeamsTabSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamsTab-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedule: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdSchedule: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphScheduleSchema }))
    .output(MicrosoftGraphScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedule: t.procedure.input(v.object({ 'team-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeamsTeamIdScheduleMicrosoftGraphShare: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        endDateTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
        ),
        notifyTeam: v.optional(v.nullable(v.boolean()), false),
        startDateTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
              ),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphOfferShiftRequestSchema }))
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'offerShiftRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'offerShiftRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'offerShiftRequest-id': v.string(),
        body: MicrosoftGraphOfferShiftRequestSchema,
      }),
    )
    .output(MicrosoftGraphOfferShiftRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphOpenShiftChangeRequestSchema }))
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'openShiftChangeRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'openShiftChangeRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'openShiftChangeRequest-id': v.string(),
        body: MicrosoftGraphOpenShiftChangeRequestSchema,
      }),
    )
    .output(MicrosoftGraphOpenShiftChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftOpenShift',
                'schedulingGroupId',
                'sharedOpenShift',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphOpenShiftSchema }))
    .output(MicrosoftGraphOpenShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'openShift-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftOpenShift',
                'schedulingGroupId',
                'sharedOpenShift',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphOpenShiftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'openShift-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'openShift-id': v.string(),
        body: MicrosoftGraphOpenShiftSchema,
      }),
    )
    .output(MicrosoftGraphOpenShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'isActive',
                'userIds',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSchedulingGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphSchedulingGroupSchema }))
    .output(MicrosoftGraphSchedulingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'schedulingGroup-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'isActive',
                'userIds',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSchedulingGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'schedulingGroup-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'schedulingGroup-id': v.string(),
        body: MicrosoftGraphSchedulingGroupSchema,
      }),
    )
    .output(MicrosoftGraphSchedulingGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShifts: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftShift',
                'schedulingGroupId',
                'sharedShift',
                'userId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphShiftCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleShifts: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphShiftSchema }))
    .output(MicrosoftGraphShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'shift-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftShift',
                'schedulingGroupId',
                'sharedShift',
                'userId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphShiftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'shift-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      v.object({ 'team-id': v.string(), 'shift-id': v.string(), body: MicrosoftGraphShiftSchema }),
    )
    .output(MicrosoftGraphShiftSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphSwapShiftsChangeRequestSchema }))
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'swapShiftsChangeRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'swapShiftsChangeRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'swapShiftsChangeRequest-id': v.string(),
        body: MicrosoftGraphSwapShiftsChangeRequestSchema,
      }),
    )
    .output(MicrosoftGraphSwapShiftsChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'iconType',
                'isActive',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTimeOffReasonCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTimeOffReasonSchema }))
    .output(MicrosoftGraphTimeOffReasonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'timeOffReason-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'iconType',
                'isActive',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTimeOffReasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'timeOffReason-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'timeOffReason-id': v.string(),
        body: MicrosoftGraphTimeOffReasonSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffReasonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTimeOffRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTimeOffRequestSchema }))
    .output(MicrosoftGraphTimeOffRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'timeOffRequest-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTimeOffRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'timeOffRequest-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'timeOffRequest-id': v.string(),
        body: MicrosoftGraphTimeOffRequestSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOff: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftTimeOff',
                'sharedTimeOff',
                'userId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTimeOffCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimesOff: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTimeOffSchema }))
    .output(MicrosoftGraphTimeOffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'timeOff-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftTimeOff',
                'sharedTimeOff',
                'userId',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTimeOffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'timeOff-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'timeOff-id': v.string(),
        body: MicrosoftGraphTimeOffSchema,
      }),
    )
    .output(MicrosoftGraphTimeOffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTags: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'memberCount',
                'tagType',
                'teamId',
                'members',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'members'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTags: t.procedure
    .input(v.object({ 'team-id': v.string(), body: MicrosoftGraphTeamworkTagSchema }))
    .output(MicrosoftGraphTeamworkTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'memberCount',
                'tagType',
                'teamId',
                'members',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'members'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(v.object({ 'team-id': v.string(), 'teamworkTag-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        body: MicrosoftGraphTeamworkTagSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
                'userId',
                'userId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'tenantId', 'userId'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        body: MicrosoftGraphTeamworkTagMemberSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersCount: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        'teamworkTagMember-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'tenantId', 'userId'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        'teamworkTagMember-id': v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        'teamworkTag-id': v.string(),
        'teamworkTagMember-id': v.string(),
        body: MicrosoftGraphTeamworkTagMemberSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkTagMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTemplate: t.procedure
    .input(
      v.object({
        'team-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
