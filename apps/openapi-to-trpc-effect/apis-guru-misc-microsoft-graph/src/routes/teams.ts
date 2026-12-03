import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTeamSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphChatMessageSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTeamSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAllChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphChannelSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsMicrosoftGraphGetAllMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphChatMessageSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'channel-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          body: MicrosoftGraphChannelSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'channel-id': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdChannelsChannelIdFilesFolderContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'channel-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          body: MicrosoftGraphConversationMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphConversationMemberSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphActionResultPartSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'conversationMember-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'conversationMember-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'conversationMember-id': Schema.String,
          body: MicrosoftGraphConversationMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphChatMessageSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            body: MicrosoftGraphChatMessageHostedContentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphChatMessageSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'contentBytes',
                  'contentBytes desc',
                  'contentType',
                  'contentType desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContents:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            body: MicrosoftGraphChatMessageHostedContentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            body: MicrosoftGraphChatMessageHostedContentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphCompleteMigration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'channel-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tenantId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            userPrincipalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphProvisionEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'channel-id': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphProvisionChannelEmailResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdMicrosoftGraphRemoveEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'channel-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
                'isHostTeam',
                'isHostTeam desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'tenantId',
                'isHostTeam',
                'team',
                'allowedMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'team', 'allowedMembers'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdSharedWithTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'sharedWithChannelTeamInfo-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'tenantId',
                'isHostTeam',
                'team',
                'allowedMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'team', 'allowedMembers'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'sharedWithChannelTeamInfo-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'sharedWithChannelTeamInfo-id': Schema.String,
          body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'sharedWithChannelTeamInfo-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'roles',
                  'roles desc',
                  'visibleHistoryStartDateTime',
                  'visibleHistoryStartDateTime desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'sharedWithChannelTeamInfo-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'channel-id': Schema.String,
            'sharedWithChannelTeamInfo-id': Schema.String,
            'conversationMember-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'configuration',
                'configuration desc',
                'displayName',
                'displayName desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApp'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdChannelsChannelIdTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          body: MicrosoftGraphTeamsTabSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'teamsTab-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApp'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'teamsTab-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdChannelsChannelIdTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'teamsTab-id': Schema.String,
          body: MicrosoftGraphTeamsTabSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdChannelsChannelIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          'teamsTab-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appDefinitions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdIncomingChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'channel-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'id desc'])).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'teamsApp', 'teamsAppDefinition'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApp', 'teamsAppDefinition'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppInstallationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTeamsAppInstallationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppInstallationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsAppInstallation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'teamsApp', 'teamsAppDefinition'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApp', 'teamsAppDefinition'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppInstallationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'teamsAppInstallation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsAppInstallation-id': Schema.String,
          body: MicrosoftGraphTeamsAppInstallationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppInstallationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'teamsAppInstallation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsAppInstallation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appDefinitions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsAppInstallation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'bot'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphConversationMemberSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphConversationMemberSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphActionResultPartSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'conversationMember-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'conversationMember-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'conversationMember-id': Schema.String,
          body: MicrosoftGraphConversationMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          shouldSetSpoSiteReadOnlyForMembers: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphClone: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          classification: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          mailNickname: Schema.optionalKey(Schema.NullOr(Schema.String)),
          partsToClone: Schema.optionalKey(MicrosoftGraphClonableTeamPartsSchema),
          visibility: Schema.optionalKey(MicrosoftGraphTeamVisibilityTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphCompleteMigration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          activityType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          chainId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          previewText: Schema.optionalKey(
            Schema.Union([MicrosoftGraphItemBodySchema, Schema.NullOr(Schema.Struct({}))]),
          ),
          recipient: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkNotificationRecipientSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
          templateParameters: Schema.optionalKey(
            Schema.Array(
              Schema.Union([MicrosoftGraphKeyValuePairSchema, Schema.NullOr(Schema.Struct({}))]),
            ),
          ),
          topic: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkActivityTopicSchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMicrosoftGraphUnarchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAsyncOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTeamsAsyncOperationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAsyncOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsAsyncOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAsyncOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'teamsAsyncOperation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdOperationsTeamsAsyncOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsAsyncOperation-id': Schema.String,
          body: MicrosoftGraphTeamsAsyncOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAsyncOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhoto: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'height', 'width'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphProfilePhotoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPhoto: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPhoto: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphProfilePhotoSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphProfilePhotoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPhotoValue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPhotoValue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'filesFolder',
                'members',
                'messages',
                'sharedWithTeams',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphChannelSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDriveItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdPrimaryChannelFilesFolderContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphConversationMemberSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMembersMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          values: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphConversationMemberSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphActionResultPartSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'conversationMember-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'conversationMember-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'conversationMember-id': Schema.String,
          body: MicrosoftGraphConversationMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphChatMessageSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphChatMessageSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'chatMessage-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdHostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            body: MicrosoftGraphChatMessageHostedContentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'chatMessage-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'chatMessage-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseDeltaFunctionResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([MicrosoftGraphChatMessageSchema, Schema.NullOr(Schema.Struct({}))]),
              ),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'hostedContents', 'replies'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'contentBytes',
                'contentBytes desc',
                'contentType',
                'contentType desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'contentBytes', 'contentType'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
            body: MicrosoftGraphChatMessageHostedContentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphCompleteMigration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelMicrosoftGraphDoesUserHaveAccessUserIdUserIdTenantIdTenantIdUserPrincipalNameUserPrincipalName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            userId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tenantId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            userPrincipalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphProvisionEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphProvisionChannelEmailResultSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelMicrosoftGraphRemoveEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
                'isHostTeam',
                'isHostTeam desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'tenantId',
                'isHostTeam',
                'team',
                'allowedMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'team', 'allowedMembers'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelSharedWithTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'sharedWithChannelTeamInfo-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'tenantId',
                'isHostTeam',
                'team',
                'allowedMembers',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'team', 'allowedMembers'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'sharedWithChannelTeamInfo-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'sharedWithChannelTeamInfo-id': Schema.String,
          body: MicrosoftGraphSharedWithChannelTeamInfoSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSharedWithChannelTeamInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'sharedWithChannelTeamInfo-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'roles',
                'roles desc',
                'visibleHistoryStartDateTime',
                'visibleHistoryStartDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'sharedWithChannelTeamInfo-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelSharedWithTeamsSharedWithChannelTeamInfoIdAllowedMembersConversationMemberId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'team-id': Schema.String,
            'sharedWithChannelTeamInfo-id': Schema.String,
            'conversationMember-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'displayName', 'roles', 'visibleHistoryStartDateTime']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'configuration',
                'configuration desc',
                'displayName',
                'displayName desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApp'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdPrimaryChannelTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTeamsTabSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsTab-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'configuration', 'displayName', 'webUrl', 'teamsApp']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApp'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'teamsTab-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdPrimaryChannelTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsTab-id': Schema.String,
          body: MicrosoftGraphTeamsTabSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPrimaryChannelTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamsTab-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appDefinitions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphScheduleSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'team-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleMicrosoftGraphShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          endDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
          ),
          notifyTeam: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          startDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                Schema.isPattern(
                  /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOfferShiftRequestCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOfferShiftRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphOfferShiftRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOfferShiftRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'offerShiftRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOfferShiftRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'offerShiftRequest-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOfferShiftRequestsOfferShiftRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'offerShiftRequest-id': Schema.String,
          body: MicrosoftGraphOfferShiftRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOfferShiftRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftChangeRequestCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShiftChangeRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          body: MicrosoftGraphOpenShiftChangeRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftChangeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'openShiftChangeRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftChangeRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'openShiftChangeRequest-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftChangeRequestsOpenShiftChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'openShiftChangeRequest-id': Schema.String,
          body: MicrosoftGraphOpenShiftChangeRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftChangeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftOpenShift',
                'schedulingGroupId',
                'sharedOpenShift',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleOpenShifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphOpenShiftSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'openShift-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftOpenShift',
                'schedulingGroupId',
                'sharedOpenShift',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'openShift-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleOpenShiftsOpenShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'openShift-id': Schema.String,
          body: MicrosoftGraphOpenShiftSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOpenShiftSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'isActive',
                'userIds',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchedulingGroupCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSchedulingGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphSchedulingGroupSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchedulingGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'schedulingGroup-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'isActive',
                'userIds',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchedulingGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'schedulingGroup-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSchedulingGroupsSchedulingGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'schedulingGroup-id': Schema.String,
          body: MicrosoftGraphSchedulingGroupSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSchedulingGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftShift',
                'schedulingGroupId',
                'sharedShift',
                'userId',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphShiftCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleShifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphShiftSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphShiftSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'shift-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftShift',
                'schedulingGroupId',
                'sharedShift',
                'userId',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphShiftSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'shift-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleShiftsShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'shift-id': Schema.String,
          body: MicrosoftGraphShiftSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphShiftSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSwapShiftsChangeRequestCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleSwapShiftsChangeRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          body: MicrosoftGraphSwapShiftsChangeRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSwapShiftsChangeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'swapShiftsChangeRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSwapShiftsChangeRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'swapShiftsChangeRequest-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleSwapShiftsChangeRequestsSwapShiftsChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'swapShiftsChangeRequest-id': Schema.String,
          body: MicrosoftGraphSwapShiftsChangeRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSwapShiftsChangeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'iconType',
                'isActive',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffReasonCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffReasons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTimeOffReasonSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffReasonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'timeOffReason-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'displayName',
                'iconType',
                'isActive',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffReasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'timeOffReason-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffReasonsTimeOffReasonId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'timeOffReason-id': Schema.String,
          body: MicrosoftGraphTimeOffReasonSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffReasonSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffRequestCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimeOffRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTimeOffRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'timeOffRequest-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'timeOffRequest-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimeOffRequestsTimeOffRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'timeOffRequest-id': Schema.String,
          body: MicrosoftGraphTimeOffRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftTimeOff',
                'sharedTimeOff',
                'userId',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdScheduleTimesOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTimeOffSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'timeOff-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'draftTimeOff',
                'sharedTimeOff',
                'userId',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'timeOff-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdScheduleTimesOffTimeOffId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'timeOff-id': Schema.String,
          body: MicrosoftGraphTimeOffSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTimeOffSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'memberCount',
                'tagType',
                'teamId',
                'members',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'members'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, body: MicrosoftGraphTeamworkTagSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'memberCount',
                'tagType',
                'teamId',
                'members',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'members'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'team-id': Schema.String, 'teamworkTag-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          body: MicrosoftGraphTeamworkTagSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'tenantId',
                'tenantId desc',
                'userId',
                'userId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'tenantId', 'userId'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagMemberCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdTagsTeamworkTagIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          body: MicrosoftGraphTeamworkTagMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          'teamworkTagMember-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'tenantId', 'userId'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          'teamworkTagMember-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTeamsTeamIdTagsTeamworkTagIdMembersTeamworkTagMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          'teamworkTag-id': Schema.String,
          'teamworkTagMember-id': Schema.String,
          body: MicrosoftGraphTeamworkTagMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkTagMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'team-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
