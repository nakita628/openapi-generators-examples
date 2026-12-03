import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BlacklistRequestSchema,
  ChannelCreateRequestSchema,
  ChannelDeleteRequestSchema,
  ChannelInfoRequestSchema,
  ChannelMessageSyncRequestSchema,
  ChannelMessageSyncResponseSchema,
  ChannelRequestSchema,
  MessageResponseSchema,
  SubscriberAddRequestSchema,
  SubscriberRemoveRequestSchema,
  SuccessResponseSchema,
  WhitelistRequestSchema,
} from '../components'

export const postChannel = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelInfo = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelDelete = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelSubscriberAdd = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelSubscriberRemove = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelSubscriberRemoveAll = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelMessagesync = os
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
  .output(ChannelMessageSyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelMaxMessageSeq = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelLastMessage = os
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
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelBlacklistAdd = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelBlacklistSet = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelBlacklistRemove = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelBlacklistRemoveAll = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelWhitelistAdd = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelWhitelistSet = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelWhitelistRemove = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelWhitelistRemoveAll = os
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
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelWhitelist = os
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
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
