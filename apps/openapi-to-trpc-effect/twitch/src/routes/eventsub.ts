import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateConduitsBodySchema,
  CreateConduitsResponseSchema,
  CreateEventSubSubscriptionBodySchema,
  CreateEventSubSubscriptionResponseSchema,
  GetConduitShardsResponseSchema,
  GetConduitsResponseSchema,
  GetEventSubSubscriptionsResponseSchema,
  UpdateConduitShardsBodySchema,
  UpdateConduitShardsResponseSchema,
  UpdateConduitsBodySchema,
  UpdateConduitsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventsubRouter = t.router({
  getEventsubConduits: t.procedure
    .output(Schema.toStandardSchemaV1(GetConduitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsubConduits: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConduitsBodySchema))
    .output(Schema.toStandardSchemaV1(CreateConduitsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsubConduits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsubConduits: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConduitsBodySchema))
    .output(Schema.toStandardSchemaV1(UpdateConduitsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsubConduitsShards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conduit_id: Schema.String,
          status: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConduitShardsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsubConduitsShards: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConduitShardsBodySchema))
    .output(Schema.toStandardSchemaV1(UpdateConduitShardsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsubSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals([
              'enabled',
              'webhook_callback_verification_pending',
              'webhook_callback_verification_failed',
              'notification_failures_exceeded',
              'authorization_revoked',
              'moderator_removed',
              'user_removed',
              'chat_user_banned',
              'version_removed',
              'beta_maintenance',
              'websocket_disconnected',
              'websocket_failed_ping_pong',
              'websocket_received_inbound_traffic',
              'websocket_connection_unused',
              'websocket_internal_error',
              'websocket_network_timeout',
              'websocket_network_error',
              'websocket_failed_to_reconnect',
              'conduit_deleted',
            ]),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'automod.message.hold',
              'automod.message.update',
              'automod.settings.update',
              'automod.terms.update',
              'channel.bits.use',
              'channel.update',
              'channel.follow',
              'channel.ad_break.begin',
              'channel.chat.clear',
              'channel.chat.clear_user_messages',
              'channel.chat.message',
              'channel.chat.message_delete',
              'channel.chat.notification',
              'channel.chat_settings.update',
              'channel.chat.user_message_hold',
              'channel.chat.user_message_update',
              'channel.shared_chat.begin',
              'channel.shared_chat.update',
              'channel.shared_chat.end',
              'channel.subscribe',
              'channel.subscription.end',
              'channel.subscription.gift',
              'channel.subscription.message',
              'channel.cheer',
              'channel.raid',
              'channel.ban',
              'channel.unban',
              'channel.unban_request.create',
              'channel.unban_request.resolve',
              'channel.moderate',
              'channel.moderator.add',
              'channel.moderator.remove',
              'channel.guest_star_session.begin',
              'channel.guest_star_session.end',
              'channel.guest_star_guest.update',
              'channel.guest_star_settings.update',
              'channel.channel_points_automatic_reward_redemption.add',
              'channel.channel_points_custom_reward.add',
              'channel.channel_points_custom_reward.update',
              'channel.channel_points_custom_reward.remove',
              'channel.channel_points_custom_reward_redemption.add',
              'channel.channel_points_custom_reward_redemption.update',
              'channel.custom_power_up_redemption.add',
              'channel.poll.begin',
              'channel.poll.progress',
              'channel.poll.end',
              'channel.prediction.begin',
              'channel.prediction.progress',
              'channel.prediction.lock',
              'channel.prediction.end',
              'channel.suspicious_user.message',
              'channel.suspicious_user.update',
              'channel.vip.add',
              'channel.vip.remove',
              'channel.warning.acknowledge',
              'channel.warning.send',
              'channel.charity_campaign.donate',
              'channel.charity_campaign.start',
              'channel.charity_campaign.progress',
              'channel.charity_campaign.stop',
              'conduit.shard.disabled',
              'drop.entitlement.grant',
              'extension.bits_transaction.create',
              'channel.goal.begin',
              'channel.goal.progress',
              'channel.goal.end',
              'channel.hype_train.begin',
              'channel.hype_train.progress',
              'channel.hype_train.end',
              'channel.shield_mode.begin',
              'channel.shield_mode.end',
              'channel.shoutout.create',
              'channel.shoutout.receive',
              'stream.online',
              'stream.offline',
              'user.authorization.grant',
              'user.authorization.revoke',
              'user.update',
              'user.whisper.message',
            ]),
          ),
          user_id: Schema.optionalKey(Schema.String),
          subscription_id: Schema.optionalKey(Schema.String),
          conduit_id: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEventSubSubscriptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsubSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEventSubSubscriptionBodySchema))
    .output(Schema.toStandardSchemaV1(CreateEventSubSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsubSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
