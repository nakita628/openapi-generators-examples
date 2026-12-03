import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getEventsubConduits = os
  .route({
    method: 'GET',
    path: '/eventsub/conduits',
    tags: ['Conduits'],
    summary: 'Gets the conduits for a client ID.',
    description:
      'Gets the [conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) for a client ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successDescription: 'Successfully retrieved conduits.',
  })
  .output(GetConduitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsubConduits = os
  .route({
    method: 'POST',
    path: '/eventsub/conduits',
    tags: ['Conduits'],
    summary: 'Creates a new conduit.',
    description:
      'Creates a new [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successDescription: 'Conduit created.',
  })
  .input(CreateConduitsBodySchema)
  .output(CreateConduitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsubConduits = os
  .route({
    method: 'DELETE',
    path: '/eventsub/conduits',
    tags: ['Conduits'],
    summary: 'Deletes a specified conduit.',
    description:
      'Deletes a specified [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). Note that it may take some time for Eventsub subscriptions on a deleted [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to show as disabled when calling [Get Eventsub Subscriptions](https://dev.twitch.tv/docs/api/reference/#get-eventsub-subscriptions).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successStatus: 204,
    successDescription:
      "Successfully deleted the conduit.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/eventsub/conduits?id=bfcfc993-26b1-b876-44d9-afe75a379dac' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsubConduits = os
  .route({
    method: 'PATCH',
    path: '/eventsub/conduits',
    tags: ['Conduits'],
    summary: 'Updates a conduit’s shard count.',
    description:
      'Updates a [conduit’s](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) shard count. To delete shards, update the count to a lower number, and the shards above the count will be deleted. For example, if the existing shard count is 100, by resetting shard count to 50, shards 50-99 are disabled.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successDescription: 'Conduit updated.',
  })
  .input(UpdateConduitsBodySchema)
  .output(UpdateConduitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsubConduitsShards = os
  .route({
    method: 'GET',
    path: '/eventsub/conduits/shards',
    tags: ['Conduits'],
    summary: 'Gets a lists of all shards for a conduit.',
    description:
      'Gets a lists of all shards for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successDescription: 'Successfully retrieved shards.',
  })
  .input(
    z.object({
      conduit_id: z.string(),
      status: z.string().exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetConduitShardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsubConduitsShards = os
  .route({
    method: 'PATCH',
    path: '/eventsub/conduits/shards',
    tags: ['Conduits'],
    summary: 'Updates shard(s) for a conduit.',
    description:
      'Updates shard(s) for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). You can update up to 100 shards in a single request.\n\n**NOTE:** Shard IDs are indexed starting at 0, so a conduit with a `shard_count` of 5 will have shards with IDs 0 through 4.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
    successStatus: 202,
    successDescription: 'Successfully updated shards.',
  })
  .input(UpdateConduitShardsBodySchema)
  .output(UpdateConduitShardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsubSubscriptions = os
  .route({
    method: 'GET',
    path: '/eventsub/subscriptions',
    tags: ['EventSub'],
    summary: 'Gets a list of EventSub subscriptions that the client in the access token created.',
    description:
      'Gets a list of EventSub subscriptions that the client in the access token created.\n\n__Authorization:__\n\nIf you use [Webhooks](https://dev.twitch.tv/docs/eventsub/handling-webhook-events) or [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.\n\n__Request Query Parameters:__\n\nUse the _status_, _type_, _user\\_id_, _subscription\\_id_, and _conduit\\_id_ query parameters to filter the list of subscriptions that are returned. The filters are mutually exclusive; the request fails if you specify more than one filter.',
    successDescription: 'Successfully retrieved the subscriptions.',
  })
  .input(
    z.object({
      status: z
        .enum([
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
        ])
        .exactOptional(),
      type: z
        .enum([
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
        ])
        .exactOptional(),
      user_id: z.string().exactOptional(),
      subscription_id: z.string().exactOptional(),
      conduit_id: z.string().exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetEventSubSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsubSubscriptions = os
  .route({
    method: 'POST',
    path: '/eventsub/subscriptions',
    tags: ['EventSub'],
    summary: 'Creates an EventSub subscription.',
    description:
      'Creates an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token. If the subscription type requires user authorization, the user must have granted your app (client ID) permissions to receive those events before you subscribe to them. For example, to subscribe to [channel.subscribe](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscribe) events, your app must get a user access token that includes the `channel:read:subscriptions` scope, which adds the required permission to your app access token’s client ID.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. If the subscription type requires user authorization, the token must include the required scope. However, if the subscription type doesn’t include user authorization, the token may include any scopes or no scopes.\n\nIf you use [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.',
    successStatus: 202,
    successDescription: 'Successfully accepted the subscription request.',
  })
  .input(CreateEventSubSubscriptionBodySchema)
  .output(CreateEventSubSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsubSubscriptions = os
  .route({
    method: 'DELETE',
    path: '/eventsub/subscriptions',
    tags: ['EventSub'],
    summary: 'Deletes an EventSub subscription.',
    description:
      'Deletes an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.',
    successStatus: 204,
    successDescription:
      "Successfully deleted the subscription.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified EventSub subscription.\n\n```bash\ncurl -X DELETE\n'https://api.twitch.tv/helix/eventsub/subscriptions?id=26b1c993-bfcf-44d9-b876-379dacafe75a' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```\n\n```bash\n# Twitch CLI example that deletes the specified subscription.\n\ntwitch api delete /eventsub/subscriptions -q id=c839a466-034a-4d77-8d4d-c9a751516e7\n```",
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
