import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphActionResultPartSchema,
  MicrosoftGraphChatCollectionResponseSchema,
  MicrosoftGraphChatMessageCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentCollectionResponseSchema,
  MicrosoftGraphChatMessageHostedContentSchema,
  MicrosoftGraphChatMessageInfoSchema,
  MicrosoftGraphChatMessageSchema,
  MicrosoftGraphChatSchema,
  MicrosoftGraphConversationMemberCollectionResponseSchema,
  MicrosoftGraphConversationMemberSchema,
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema,
  MicrosoftGraphPinnedChatMessageInfoSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppInstallationCollectionResponseSchema,
  MicrosoftGraphTeamsAppInstallationSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamsTabCollectionResponseSchema,
  MicrosoftGraphTeamsTabSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkUserIdentitySchema,
} from '../components'

const t = initTRPC.create()

export const chatsRouter = t.router({
  getChats: t.procedure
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
                'chatType',
                'chatType desc',
                'createdDateTime',
                'createdDateTime desc',
                'lastUpdatedDateTime',
                'lastUpdatedDateTime desc',
                'onlineMeetingInfo',
                'onlineMeetingInfo desc',
                'tenantId',
                'tenantId desc',
                'topic',
                'topic desc',
                'viewpoint',
                'viewpoint desc',
                'webUrl',
                'webUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'chatType',
                'createdDateTime',
                'lastUpdatedDateTime',
                'onlineMeetingInfo',
                'tenantId',
                'topic',
                'viewpoint',
                'webUrl',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChats: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphChatSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsCount: t.procedure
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
  getChatsMicrosoftGraphGetAllMessages: t.procedure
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
  getChatsChatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'chatType',
                'createdDateTime',
                'lastUpdatedDateTime',
                'onlineMeetingInfo',
                'tenantId',
                'topic',
                'viewpoint',
                'webUrl',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'installedApps',
                'lastMessagePreview',
                'members',
                'messages',
                'pinnedMessages',
                'tabs',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'chat-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, body: MicrosoftGraphChatSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdInstalledApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, body: MicrosoftGraphTeamsAppInstallationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppInstallationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  deleteChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'teamsAppInstallation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdInstalledAppsTeamsAppInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'teamsAppInstallation-id': Schema.String,
          body: MicrosoftGraphTeamsAppInstallationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppInstallationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdInstalledAppsTeamsAppInstallationIdMicrosoftGraphUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'teamsAppInstallation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdInstalledAppsTeamsAppInstallationIdTeamsAppDefinition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdLastMessagePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'body',
                'createdDateTime',
                'eventDetail',
                'from',
                'isDeleted',
                'messageType',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdLastMessagePreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'chat-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdLastMessagePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, body: MicrosoftGraphChatMessageInfoSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, body: MicrosoftGraphConversationMemberSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMembersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMembersMicrosoftGraphAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  deleteChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'conversationMember-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMembersConversationMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'conversationMember-id': Schema.String,
          body: MicrosoftGraphConversationMemberSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphConversationMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, body: MicrosoftGraphChatMessageSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  deleteChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'chatMessage-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMessagesChatMessageIdHostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageHostedContentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageHostedContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  deleteChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessageHostedContent-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdHostedContentsChatMessageHostedContentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'chatMessage-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdMicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'chatMessage-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMessagesChatMessageIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          body: MicrosoftGraphChatMessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphChatMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdMessagesChatMessageIdRepliesMicrosoftGraphDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  getChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'chat-id': Schema.String,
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
  deleteChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'chat-id': Schema.String,
            'chatMessage-id': Schema.String,
            'chatMessage-id1': Schema.String,
            'chatMessageHostedContent-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchChatsChatIdMessagesChatMessageIdRepliesChatMessageId1HostedContentsChatMessageHostedContentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'chat-id': Schema.String,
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
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMessagesChatMessageIdRepliesChatMessageId1MicrosoftGraphUndoSoftDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'chatMessage-id': Schema.String,
          'chatMessage-id1': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphHideForUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          user: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkUserIdentitySchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatReadForUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          user: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkUserIdentitySchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphMarkChatUnreadForUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          lastMessageReadDateTime: Schema.optionalKey(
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
          user: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkUserIdentitySchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdMicrosoftGraphSendActivityNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdMicrosoftGraphUnhideForUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          user: Schema.optionalKey(
            Schema.Union([
              MicrosoftGraphTeamworkUserIdentitySchema,
              Schema.NullOr(Schema.Struct({})),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
            Schema.Array(Schema.Literals(['id', 'message'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'message'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPinnedChatMessageInfoCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatsChatIdPinnedMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          body: MicrosoftGraphPinnedChatMessageInfoSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPinnedChatMessageInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'pinnedChatMessageInfo-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'message'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'message'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPinnedChatMessageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'pinnedChatMessageInfo-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdPinnedMessagesPinnedChatMessageInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'pinnedChatMessageInfo-id': Schema.String,
          body: MicrosoftGraphPinnedChatMessageInfoSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphPinnedChatMessageInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdPinnedMessagesPinnedChatMessageInfoIdMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'pinnedChatMessageInfo-id': Schema.String,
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
  getChatsChatIdTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  postChatsChatIdTabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, body: MicrosoftGraphTeamsTabSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
  deleteChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'chat-id': Schema.String, 'teamsTab-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChatsChatIdTabsTeamsTabId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
          'teamsTab-id': Schema.String,
          body: MicrosoftGraphTeamsTabSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsTabSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChatsChatIdTabsTeamsTabIdTeamsApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat-id': Schema.String,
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
})
