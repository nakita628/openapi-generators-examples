import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchIMAddressResponseSchema,
  BlacklistRequestSchema,
  ChannelCreateRequestSchema,
  ChannelDeleteRequestSchema,
  ChannelInfoRequestSchema,
  ChannelMessageSyncRequestSchema,
  ChannelMessageSyncResponseSchema,
  ChannelRequestSchema,
  ClearUnreadRequestSchema,
  ConnectionRequestSchema,
  ConnzResponseSchema,
  ConversationListRequestSchema,
  ConversationListResponseSchema,
  DeleteConversationRequestSchema,
  DeviceQuitRequestSchema,
  EventAppendRequestSchema,
  EventAppendResponseSchema,
  EventSyncRequestSchema,
  EventSyncResponseSchema,
  IMAddressResponseSchema,
  LegacyConversationSyncItemSchema,
  LegacyConversationSyncRequestSchema,
  ManagerLoginRequestSchema,
  ManagerLoginResponseSchema,
  MessageResponseSchema,
  MessageSearchRequestSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
  MessageSyncAckRequestSchema,
  MessageSyncRequestSchema,
  MessagesSearchRequestSchema,
  OnlineStatusResponseSchema,
  SetUnreadRequestSchema,
  SubscriberAddRequestSchema,
  SubscriberRemoveRequestSchema,
  SuccessResponseSchema,
  SystemSettingsResponseSchema,
  SystemUidsRequestSchema,
  TagRemoveRequestSchema,
  TagResponseSchema,
  TmpChannelSubscriberSetRequestSchema,
  UpdatePluginNoRequestSchema,
  UpdateTokenRequestSchema,
  VarzResponseSchema,
  WhitelistRequestSchema,
} from './components'

export const contract = {
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['System'],
      summary: 'Health Check',
      description: 'Check the health status of the WuKongIM server and cluster',
      successDescription: 'Server is healthy',
    })
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) }))),
  getMigrateResult: oc
    .route({
      method: 'GET',
      path: '/migrate/result',
      tags: ['System'],
      summary: 'Get Migration Result',
      description: 'Get the result of database migration operations',
      successDescription: 'Migration result',
    })
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('Migration status')),
          message: v.pipe(v.string(), v.description('Migration message')),
        }),
      ),
    ),
  getDocs: oc.route({
    method: 'GET',
    path: '/docs',
    tags: ['Documentation'],
    summary: 'API Documentation',
    description: 'Swagger UI interface for API documentation (available in development mode only)',
    successDescription: 'Swagger UI HTML page',
  }),
  getDocsOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/docs/openapi.json',
      tags: ['Documentation'],
      summary: 'OpenAPI Specification',
      description: 'Get the OpenAPI 3.0 specification file',
      successDescription: 'OpenAPI specification',
    })
    .output(v.object({})),
  getDocsHealth: oc
    .route({
      method: 'GET',
      path: '/docs/health',
      tags: ['Documentation'],
      summary: 'Documentation Service Health',
      description: 'Health check for the documentation service',
      successDescription: 'Documentation service status',
    })
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          service: v.pipe(v.string(), v.metadata({ examples: ['docs'] })),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['WuKongIM API Documentation Service'] }),
          ),
          endpoints: v.partial(
            v.object({
              swagger_ui: v.pipe(v.string(), v.metadata({ examples: ['/docs'] })),
              openapi_spec: v.pipe(v.string(), v.metadata({ examples: ['/docs/openapi.json'] })),
              health_check: v.pipe(v.string(), v.metadata({ examples: ['/docs/health'] })),
            }),
          ),
        }),
      ),
    ),
  getRoute: oc
    .route({
      method: 'GET',
      path: '/route',
      tags: ['Route'],
      summary: 'Get User IM Address',
      description: 'Get the IM connection address for users',
      successDescription: 'IM connection addresses',
    })
    .input(
      v.object({
        intranet: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(IMAddressResponseSchema),
  postRouteBatch: oc
    .route({
      method: 'POST',
      path: '/route/batch',
      tags: ['Route'],
      summary: 'Batch Get User IM Addresses',
      description: 'Get IM connection addresses for multiple users',
      successDescription: 'Batch IM connection addresses',
    })
    .input(
      v.object({
        intranet: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(BatchIMAddressResponseSchema)),
  postUserToken: oc
    .route({
      method: 'POST',
      path: '/user/token',
      tags: ['User'],
      summary: 'Update User Token',
      description: 'Update authentication token for a user',
      successDescription: 'Token updated successfully',
    })
    .input(UpdateTokenRequestSchema)
    .output(SuccessResponseSchema),
  postUserDeviceQuit: oc
    .route({
      method: 'POST',
      path: '/user/device_quit',
      tags: ['User'],
      summary: 'Force Device Quit',
      description: 'Force a user device to quit/disconnect',
      successDescription: 'Device quit successfully',
    })
    .input(DeviceQuitRequestSchema)
    .output(SuccessResponseSchema),
  postUserOnlinestatus: oc
    .route({
      method: 'POST',
      path: '/user/onlinestatus',
      tags: ['User'],
      summary: 'Get User Online Status',
      description: 'Get online status for multiple users',
      successDescription: 'User online status',
    })
    .input(v.pipe(v.array(v.string()), v.metadata({ examples: [['user1', 'user2', 'user3']] })))
    .output(v.array(OnlineStatusResponseSchema)),
  getUserSystemuids: oc
    .route({
      method: 'GET',
      path: '/user/systemuids',
      tags: ['User'],
      summary: 'Get System UIDs',
      description: 'Get list of system user IDs',
      successDescription: 'List of system UIDs',
    })
    .output(v.pipe(v.array(v.string()), v.metadata({ examples: [['system', 'admin', 'bot']] }))),
  postUserSystemuidsAdd: oc
    .route({
      method: 'POST',
      path: '/user/systemuids_add',
      tags: ['User'],
      summary: 'Add System UIDs',
      description: 'Add users to system UID list',
      successDescription: 'System UIDs added successfully',
    })
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema),
  postUserSystemuidsRemove: oc
    .route({
      method: 'POST',
      path: '/user/systemuids_remove',
      tags: ['User'],
      summary: 'Remove System UIDs',
      description: 'Remove users from system UID list',
      successDescription: 'System UIDs removed successfully',
    })
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema),
  postUserSystemuidsAddToCache: oc
    .route({
      method: 'POST',
      path: '/user/systemuids_add_to_cache',
      tags: ['User'],
      summary: 'Add System UIDs to Cache',
      description: 'Add system UIDs to cache only (internal use)',
      successDescription: 'System UIDs added to cache successfully',
    })
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema),
  postUserSystemuidsRemoveFromCache: oc
    .route({
      method: 'POST',
      path: '/user/systemuids_remove_from_cache',
      tags: ['User'],
      summary: 'Remove System UIDs from Cache',
      description: 'Remove system UIDs from cache only (internal use)',
      successDescription: 'System UIDs removed from cache successfully',
    })
    .input(SystemUidsRequestSchema)
    .output(SuccessResponseSchema),
  postUserUpdatePluginNo: oc
    .route({
      method: 'POST',
      path: '/user/update_plugin_no',
      tags: ['User'],
      summary: 'Update Plugin Number',
      description: 'Update plugin number for a user',
      successDescription: 'Plugin number updated successfully',
    })
    .input(UpdatePluginNoRequestSchema)
    .output(SuccessResponseSchema),
  postConnRemove: oc
    .route({
      method: 'POST',
      path: '/conn/remove',
      tags: ['Connection'],
      summary: 'Remove Connection',
      description: 'Remove a specific user connection',
      successDescription: 'Connection removed successfully',
    })
    .input(ConnectionRequestSchema)
    .output(SuccessResponseSchema),
  postConnKick: oc
    .route({
      method: 'POST',
      path: '/conn/kick',
      tags: ['Connection'],
      summary: 'Kick Connection',
      description: 'Kick/disconnect a specific user connection',
      successDescription: 'Connection kicked successfully',
    })
    .input(ConnectionRequestSchema)
    .output(SuccessResponseSchema),
  postChannel: oc
    .route({
      method: 'POST',
      path: '/channel',
      tags: ['Channel'],
      summary: 'Create or Update Channel | 创建或更新频道',
      description:
        'Create a new channel or update an existing channel with basic information and initial subscribers. This is the primary endpoint for channel management.\n\n**功能说明：**\n- 创建新频道或更新现有频道\n- 设置频道基本信息（大群、禁言、解散等状态）\n- 添加初始订阅者（不支持个人频道）\n- 支持重置订阅者列表\n- 个人频道支持陌生人消息设置\n\n**Channel Types:**\n- 1: Person channel (个人频道) - Direct messaging\n- 2: Group channel (群组频道) - Group messaging\n- Other values: Custom channel types\n\n**Important Notes:**\n- Person channels (channel_type=1) do not support subscribers\n- Use reset=1 to replace all existing subscribers\n- Special characters in channel_id are not allowed\n- System will automatically route to appropriate cluster node',
      successDescription: 'Channel created/updated successfully',
    })
    .input(ChannelCreateRequestSchema)
    .output(SuccessResponseSchema),
  postChannelInfo: oc
    .route({
      method: 'POST',
      path: '/channel/info',
      tags: ['Channel'],
      summary: 'Update Channel Info | 更新频道信息',
      description:
        'Update or add channel basic information without affecting subscribers. This endpoint only modifies channel metadata and settings.\n\n**功能说明：**\n- 更新或添加频道基本信息\n- 不影响现有订阅者\n- 支持设置大群、禁言、解散等状态\n- 个人频道支持陌生人消息设置\n- 自动路由到相应集群节点\n\n**Use Cases:**\n- Change channel ban status\n- Enable/disable large group mode\n- Update send ban settings\n- Configure stranger message permissions for person channels',
      successDescription: 'Channel info updated successfully',
    })
    .input(ChannelInfoRequestSchema)
    .output(SuccessResponseSchema),
  postChannelDelete: oc
    .route({
      method: 'POST',
      path: '/channel/delete',
      tags: ['Channel'],
      summary: 'Delete Channel | 删除频道',
      description:
        'Delete a channel permanently. This will disband the channel and clear all messages. Not supported for person channels.\n\n**功能说明：**\n- 永久删除频道\n- 解散频道并清除所有消息\n- 不支持个人频道（channel_type=1）\n- 会自动清理相关订阅者和会话\n- 操作不可逆，请谨慎使用\n\n**Warning:** This operation is irreversible. All channel data including messages, subscribers, and settings will be permanently lost.',
      successDescription: 'Channel deleted successfully',
    })
    .input(ChannelDeleteRequestSchema)
    .output(SuccessResponseSchema),
  postChannelSubscriberAdd: oc
    .route({
      method: 'POST',
      path: '/channel/subscriber_add',
      tags: ['Channel'],
      summary: 'Add Channel Subscribers | 添加频道订阅者',
      description:
        "Add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.\n\n**功能说明：**\n- 向频道添加订阅者\n- 不支持个人频道（channel_type=1）\n- 如果频道不存在会自动创建\n- 支持重置现有订阅者\n- 会自动创建相关会话\n\n**Use Cases:**\n- Add new members to a group\n- Bulk add subscribers\n- Reset entire subscriber list\n- Create channel with initial subscribers",
      successDescription: 'Subscribers added successfully',
    })
    .input(SubscriberAddRequestSchema)
    .output(SuccessResponseSchema),
  postChannelSubscriberRemove: oc
    .route({
      method: 'POST',
      path: '/channel/subscriber_remove',
      tags: ['Channel'],
      summary: 'Remove Channel Subscribers | 移除频道订阅者',
      description:
        'Remove subscribers from a channel. Not supported for person channels. Will also delete their conversations with the channel.\n\n**功能说明：**\n- 从频道移除订阅者\n- 不支持个人频道（channel_type=1）\n- 会自动删除被移除用户的相关会话\n- 被移除用户将无法接收频道消息\n\n**Use Cases:**\n- Remove members from a group\n- Bulk remove subscribers\n- Clean up inactive users\n- Manage group membership',
      successDescription: 'Subscribers removed successfully',
    })
    .input(SubscriberRemoveRequestSchema)
    .output(SuccessResponseSchema),
  postChannelSubscriberRemoveAll: oc
    .route({
      method: 'POST',
      path: '/channel/subscriber_remove_all',
      tags: ['Channel'],
      summary: 'Remove All Channel Subscribers | 移除频道所有订阅者',
      description:
        'Remove all subscribers from a channel. Not supported for person channels. Will also delete all related conversations and tags.\n\n**功能说明：**\n- 移除频道的所有订阅者\n- 不支持个人频道（channel_type=1）\n- 会自动删除所有相关会话\n- 会清除频道标签（tag）\n\n**Use Cases:**\n- Clear all members from a group\n- Reset channel membership\n- Prepare channel for deletion',
      successDescription: 'All subscribers removed successfully',
    })
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema),
  postTmpchannelSubscriberSet: oc
    .route({
      method: 'POST',
      path: '/tmpchannel/subscriber_set',
      tags: ['Channel'],
      summary: 'Set Temporary Channel Subscribers | 设置临时频道订阅者',
      description:
        'Set subscribers for a temporary channel. This is an internal API used for cluster node communication to manage temporary channel subscriptions.\n\n**功能说明：**\n- 设置临时频道的订阅者\n- 这是内部API，用于集群节点间通信\n- 临时频道用于特殊场景，如临时群组或会话\n- 会自动创建和管理频道标签（tag）\n\n**注意：** 此接口主要用于系统内部调用，不建议外部直接使用。',
      successDescription: 'Temporary channel subscribers set successfully',
    })
    .input(TmpChannelSubscriberSetRequestSchema)
    .output(SuccessResponseSchema),
  postMessageSend: oc
    .route({
      method: 'POST',
      path: '/message/send',
      tags: ['Message'],
      summary: 'Send Message',
      description: 'Send a message to a channel',
      successDescription: 'Message sent successfully',
    })
    .input(MessageSendRequestSchema)
    .output(MessageSendResponseSchema),
  postMessageSendbatch: oc
    .route({
      method: 'POST',
      path: '/message/sendbatch',
      tags: ['Message'],
      summary: 'Send Batch Messages',
      description: 'Send multiple messages in batch',
      successDescription: 'Batch messages sent successfully',
    })
    .input(v.array(MessageSendRequestSchema))
    .output(v.array(MessageSendResponseSchema)),
  postMessageSync: oc
    .route({
      method: 'POST',
      path: '/message/sync',
      tags: ['Message'],
      summary: 'Message Sync (Deprecated)',
      description: 'Message synchronization in write mode (will be deprecated)',
      deprecated: true,
      successDescription: 'Messages synchronized successfully',
    })
    .input(MessageSyncRequestSchema)
    .output(v.array(MessageResponseSchema)),
  postMessageSyncack: oc
    .route({
      method: 'POST',
      path: '/message/syncack',
      tags: ['Message'],
      summary: 'Message Sync Acknowledgment (Deprecated)',
      description: 'Message synchronization acknowledgment in write mode (will be deprecated)',
      deprecated: true,
      successDescription: 'Sync acknowledgment processed successfully',
    })
    .input(MessageSyncAckRequestSchema)
    .output(SuccessResponseSchema),
  postMessages: oc
    .route({
      method: 'POST',
      path: '/messages',
      tags: ['Message'],
      summary: 'Search Messages',
      description: 'Search for multiple messages',
      successDescription: 'Messages found',
    })
    .input(MessagesSearchRequestSchema)
    .output(v.array(MessageResponseSchema)),
  postMessage: oc
    .route({
      method: 'POST',
      path: '/message',
      tags: ['Message'],
      summary: 'Search Single Message',
      description: 'Search for a single message',
      successDescription: 'Message found',
    })
    .input(MessageSearchRequestSchema)
    .output(MessageResponseSchema),
  postMessageEvent: oc
    .route({
      method: 'POST',
      path: '/message/event',
      tags: ['Message Event'],
      summary: 'Append Message Event',
      description:
        'Append an event on a message identified by `client_msg_no`. Message is the anchor entity; events are projections on top of that message.\n\n`event_key` identifies an event lane within the same message (defaults to `main`).\n\n**Routing:**\n- `stream.delta` is handled in memory cache for low latency.\n- All other event types are persisted through Raft.\n- Requests are automatically forwarded to the slot leader node.',
      successDescription: 'Event appended successfully',
    })
    .input(EventAppendRequestSchema)
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
          data: EventAppendResponseSchema,
        }),
      ),
    ),
  postMessageEventsync: oc
    .route({
      method: 'POST',
      path: '/message/eventsync',
      tags: ['Message Event'],
      summary: 'Sync Message Events',
      description:
        'Retrieve projected event states for a specific message by `client_msg_no`, ordered by `msg_event_seq`. Supports cursor-based pagination via `from_msg_event_seq` and optional `event_key` filtering.\n\nRequests are automatically forwarded to the slot leader node.',
      successDescription: 'Events synced successfully',
    })
    .input(EventSyncRequestSchema)
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
          data: EventSyncResponseSchema,
        }),
      ),
    ),
  postChannelMessagesync: oc
    .route({
      method: 'POST',
      path: '/channel/messagesync',
      tags: ['Message'],
      summary: 'Sync Channel Messages',
      description:
        'Synchronize messages from a channel with pagination support. For stream messages, response can include merged event state (`event_meta`) and sync hint (`event_sync_hint`).',
      successDescription: 'Channel messages synchronized successfully',
    })
    .input(ChannelMessageSyncRequestSchema)
    .output(ChannelMessageSyncResponseSchema),
  getChannelMaxMessageSeq: oc
    .route({
      method: 'GET',
      path: '/channel/max_message_seq',
      tags: ['Message'],
      summary: 'Get Channel Max Message Sequence',
      description: 'Get the maximum message sequence number for a channel',
      successDescription: 'Maximum message sequence',
    })
    .input(
      v.object({
        channel_id: v.string(),
        channel_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message_seq: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum message sequence number'),
            v.metadata({ examples: [12345] }),
          ),
        }),
      ),
    ),
  getChannelLastMessage: oc
    .route({
      method: 'GET',
      path: '/channel/last_message',
      tags: ['Message'],
      summary: 'Get Channel Last Message',
      description:
        'Get the last message of a channel. For personal channels, login_uid is required to construct the correct channel identifier.',
      successDescription: 'Last message of the channel',
    })
    .input(
      v.object({
        channel_id: v.string(),
        channel_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2)]),
        ),
        login_uid: v.optional(v.string()),
      }),
    )
    .output(MessageResponseSchema),
  postConversationsClearUnread: oc
    .route({
      method: 'POST',
      path: '/conversations/clearUnread',
      tags: ['Conversation'],
      summary: 'Clear Conversation Unread',
      description: 'Advance the membership badge baseline to the latest committed ordinary message',
      successDescription: 'Unread count cleared successfully',
    })
    .input(ClearUnreadRequestSchema)
    .output(SuccessResponseSchema),
  postConversationsSetUnread: oc
    .route({
      method: 'POST',
      path: '/conversations/setUnread',
      tags: ['Conversation'],
      summary: 'Set Conversation Unread',
      description:
        'Monotonically advance the membership badge baseline so unread is capped at the requested count',
      successDescription: 'Unread count set successfully',
    })
    .input(SetUnreadRequestSchema)
    .output(SuccessResponseSchema),
  postConversationsDelete: oc
    .route({
      method: 'POST',
      path: '/conversations/delete',
      tags: ['Conversation'],
      summary: 'Delete Conversation',
      description: 'Hide currently visible history while preserving channel membership',
      successDescription: 'Conversation deleted successfully',
    })
    .input(DeleteConversationRequestSchema)
    .output(SuccessResponseSchema),
  postConversationList: oc
    .route({
      method: 'POST',
      path: '/conversation/list',
      tags: ['Conversation'],
      summary: 'List Membership-Backed Conversations',
      description:
        'Reads Leader-persisted messages without runtime activation. Failed SENDs may appear. Any read error fails the page; retry the original cursor.',
      successDescription: 'Membership candidates scanned and conversations constructed',
    })
    .input(ConversationListRequestSchema)
    .output(ConversationListResponseSchema),
  postConversationSync: oc
    .route({
      method: 'POST',
      path: '/conversation/sync',
      tags: ['Conversation'],
      summary: 'Sync Conversations (Legacy)',
      description:
        'Legacy heads and recents read current-Leader persisted storage without runtime activation. Failed SENDs may appear. Any read failure aborts the request; retry the original request. Legacy fields, filters and cursor rules remain unchanged. List and sync share 16 active requests and a five-second deadline. Sync allows up to 1,000 candidates, 200 Channels per batch, 10,000 requested recent messages and 32 MiB of base/stream payloads; exhausted budgets fail without partial data.',
      successDescription: 'Legacy conversation synchronization result',
    })
    .input(LegacyConversationSyncRequestSchema)
    .output(v.array(LegacyConversationSyncItemSchema)),
  postConversationsActivate: oc
    .route({
      method: 'POST',
      path: '/conversations/activate',
      tags: ['Conversation'],
      summary: 'Activate Conversation',
      description: 'Prioritize a valid membership in future directory pages',
      successDescription: 'Conversation activated successfully',
    })
    .input(DeleteConversationRequestSchema)
    .output(SuccessResponseSchema),
  getConnz: oc
    .route({
      method: 'GET',
      path: '/connz',
      tags: ['Monitoring'],
      summary: 'Get Connection Information',
      description: 'Get detailed information about connections',
      successDescription: 'Connection information',
    })
    .input(
      v.object({
        sort: v.optional(
          v.optional(v.picklist(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes']), 'in_msgs'),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        uid: v.optional(v.string()),
        node_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ConnzResponseSchema),
  getVarz: oc
    .route({
      method: 'GET',
      path: '/varz',
      tags: ['Monitoring'],
      summary: 'Get System Variables',
      description: 'Get system variables and metrics',
      successDescription: 'System variables and metrics',
    })
    .input(
      v.object({
        show: v.optional(v.literal('conn')),
        conn_limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        node_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(VarzResponseSchema),
  postChannelBlacklistAdd: oc
    .route({
      method: 'POST',
      path: '/channel/blacklist_add',
      tags: ['Channel'],
      summary: 'Add Channel Blacklist | 添加频道黑名单',
      description:
        'Add users to channel blacklist. Blacklisted users cannot send or receive messages in the channel and their conversations will be deleted.\n\n**功能说明：**\n- 将用户添加到频道黑名单\n- 黑名单用户无法在频道中发送或接收消息\n- 会自动删除黑名单用户的相关会话\n- 不支持个人频道（channel_type=1）\n- 直播频道（live channel）不处理会话删除',
      successDescription: 'Users added to blacklist successfully',
    })
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema),
  postChannelBlacklistSet: oc
    .route({
      method: 'POST',
      path: '/channel/blacklist_set',
      tags: ['Channel'],
      summary: 'Set Channel Blacklist | 设置频道黑名单',
      description:
        'Set (replace) the entire blacklist for a channel. This will remove all existing blacklist entries and replace them with the provided list.\n\n**功能说明：**\n- 设置（替换）频道的完整黑名单\n- 会先清除所有现有黑名单条目，然后添加新的条目\n- 如果UIDs为空，则清空整个黑名单\n- 会自动删除黑名单用户的相关会话\n- 直播频道（live channel）不处理会话删除',
      successDescription: 'Blacklist set successfully',
    })
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema),
  postChannelBlacklistRemove: oc
    .route({
      method: 'POST',
      path: '/channel/blacklist_remove',
      tags: ['Channel'],
      summary: 'Remove Channel Blacklist | 移除频道黑名单',
      description:
        'Remove specific users from channel blacklist. Removed users will have their conversations restored if applicable.\n\n**功能说明：**\n- 从频道黑名单中移除指定用户\n- 会恢复被移除用户的会话（如果适用）\n- 直播频道（live channel）不处理会话恢复',
      successDescription: 'Users removed from blacklist successfully',
    })
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema),
  postChannelBlacklistRemoveAll: oc
    .route({
      method: 'POST',
      path: '/channel/blacklist_remove_all',
      tags: ['Channel'],
      summary: 'Remove All Channel Blacklist | 移除频道所有黑名单',
      description:
        'Remove all users from channel blacklist.\n\n**功能说明：**\n- 移除频道的所有黑名单用户\n- 清空后所有之前被拉黑的用户可以重新访问频道\n- 支持所有频道类型',
      successDescription: 'All blacklist entries removed successfully',
    })
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema),
  postChannelWhitelistAdd: oc
    .route({
      method: 'POST',
      path: '/channel/whitelist_add',
      tags: ['Channel'],
      summary: 'Add Channel Whitelist | 添加频道白名单',
      description:
        'Add users to channel whitelist. Only whitelisted users can send messages to the channel when whitelist mode is enabled.\n\n**功能说明：**\n- 将用户添加到频道白名单\n- 启用白名单模式时，只有白名单用户可以向频道发送消息\n- 对于个人频道，会自动创建相关会话\n- 支持所有频道类型',
      successDescription: 'Users added to whitelist successfully',
    })
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema),
  postChannelWhitelistSet: oc
    .route({
      method: 'POST',
      path: '/channel/whitelist_set',
      tags: ['Channel'],
      summary: 'Set Channel Whitelist | 设置频道白名单',
      description:
        'Set (replace) the entire whitelist for a channel. This will remove all existing whitelist entries and replace them with the provided list.\n\n**功能说明：**\n- 设置（替换）频道的完整白名单\n- 会先清除所有现有白名单条目，然后添加新的条目\n- 如果UIDs为空，则清空整个白名单\n- 支持所有频道类型',
      successDescription: 'Whitelist set successfully',
    })
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema),
  postChannelWhitelistRemove: oc
    .route({
      method: 'POST',
      path: '/channel/whitelist_remove',
      tags: ['Channel'],
      summary: 'Remove Channel Whitelist | 移除频道白名单',
      description:
        'Remove specific users from channel whitelist.\n\n**功能说明：**\n- 从频道白名单中移除指定用户\n- 移除后用户将无法向频道发送消息（如果启用白名单模式）\n- 支持所有频道类型',
      successDescription: 'Users removed from whitelist successfully',
    })
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema),
  postChannelWhitelistRemoveAll: oc
    .route({
      method: 'POST',
      path: '/channel/whitelist_remove_all',
      tags: ['Channel'],
      summary: 'Remove All Channel Whitelist | 移除频道所有白名单',
      description:
        'Remove all users from channel whitelist.\n\n**功能说明：**\n- 移除频道的所有白名单用户\n- 清空后如果频道启用白名单模式，将没有用户可以发送消息\n- 支持所有频道类型',
      successDescription: 'All whitelist entries removed successfully',
    })
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema),
  getChannelWhitelist: oc
    .route({
      method: 'GET',
      path: '/channel/whitelist',
      tags: ['Channel'],
      summary: 'Get Channel Whitelist',
      description: 'Get channel whitelist users',
      successDescription: 'Channel whitelist users',
    })
    .input(
      v.object({
        channel_id: v.string(),
        channel_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(v.string())),
  getTag: oc
    .route({
      method: 'GET',
      path: '/tag',
      tags: ['Tag'],
      summary: 'Get Tag',
      description: 'Get tag information',
      successDescription: 'Tag information',
    })
    .input(v.object({ tag: v.string() }))
    .output(TagResponseSchema),
  postTagRemove: oc
    .route({
      method: 'POST',
      path: '/tag/remove',
      tags: ['Tag'],
      summary: 'Remove Tag',
      description: 'Remove a tag',
      successDescription: 'Tag removed successfully',
    })
    .input(TagRemoveRequestSchema)
    .output(SuccessResponseSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tag'],
      summary: 'List Tags',
      description: 'Get list of all tags',
      successDescription: 'List of tags',
    })
    .output(v.array(TagResponseSchema)),
  postManagerLogin: oc
    .route({
      method: 'POST',
      path: '/manager/login',
      tags: ['Manager'],
      summary: 'Manager Login',
      description: 'Login for manager access',
      successDescription: 'Login successful',
    })
    .input(ManagerLoginRequestSchema)
    .output(ManagerLoginResponseSchema),
  getVarzSetting: oc
    .route({
      method: 'GET',
      path: '/varz/setting',
      tags: ['Monitoring'],
      summary: 'Get System Settings',
      description: 'Get system configuration settings',
      successDescription: 'System settings',
    })
    .output(SystemSettingsResponseSchema),
}
