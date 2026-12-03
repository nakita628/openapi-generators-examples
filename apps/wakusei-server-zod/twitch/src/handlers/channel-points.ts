import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateCustomRewardsResponseSchema,
  GetCustomRewardRedemptionResponseSchema,
  GetCustomRewardResponseSchema,
  UpdateCustomRewardResponseSchema,
  UpdateRedemptionStatusResponseSchema,
} from '../components'

export const getChannelPointsCustomRewards = os
  .route({
    method: 'GET',
    path: '/channel_points/custom_rewards',
    tags: ['Channel Points'],
    summary: 'Gets a list of custom rewards that the specified broadcaster created.',
    description:
      'Gets a list of custom rewards that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 rewards, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
    successDescription: 'Successfully retrieved the broadcaster’s list of custom rewards.',
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      only_manageable_rewards: z.stringbool().exactOptional(),
    }),
  )
  .output(GetCustomRewardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelPointsCustomRewards = os
  .route({
    method: 'POST',
    path: '/channel_points/custom_rewards',
    tags: ['Channel Points'],
    summary: 'Creates a Custom Reward in the broadcaster’s channel.',
    description:
      'Creates a Custom Reward in the broadcaster’s channel. The maximum number of custom rewards per channel is 50, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
    successDescription: 'Successfully created the custom reward.',
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      title: z
        .string()
        .meta({
          description:
            'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
        }),
      cost: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The cost of the reward, in Channel Points. The minimum is 1 point.',
        }),
      prompt: z
        .string()
        .meta({
          description:
            'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
        })
        .exactOptional(),
      is_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
        })
        .exactOptional(),
      background_color: z
        .string()
        .meta({
          description:
            'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
        })
        .exactOptional(),
      is_user_input_required: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
        })
        .exactOptional(),
      is_max_per_stream_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
        })
        .exactOptional(),
      max_per_stream: z
        .int32()
        .meta({
          description:
            'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
        })
        .exactOptional(),
      is_max_per_user_per_stream_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
        })
        .exactOptional(),
      max_per_user_per_stream: z
        .int32()
        .meta({
          description:
            'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
        })
        .exactOptional(),
      is_global_cooldown_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
        })
        .exactOptional(),
      global_cooldown_seconds: z
        .int32()
        .meta({
          description:
            'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
        })
        .exactOptional(),
      should_redemptions_skip_request_queue: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateCustomRewardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelPointsCustomRewards = os
  .route({
    method: 'DELETE',
    path: '/channel_points/custom_rewards',
    tags: ['Channel Points'],
    summary: 'Deletes a custom reward that the broadcaster created.',
    description:
      'Deletes a custom reward that the broadcaster created.\n\nThe app used to create the reward is the only app that may delete it. If the reward’s redemption status is UNFULFILLED at the time the reward is deleted, its redemption status is marked as FULFILLED.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
    successStatus: 204,
    successDescription:
      "Successfully deleted the custom reward.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified custom reward.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&id=b045196d-9ce7-4a27-a9b9-279ed341ab28' \\\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
  })
  .input(z.object({ broadcaster_id: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelPointsCustomRewards = os
  .route({
    method: 'PATCH',
    path: '/channel_points/custom_rewards',
    tags: ['Channel Points'],
    summary: 'Updates a custom reward.',
    description:
      'Updates a custom reward. The app used to create the reward is the only app that may update the reward.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.\n\n__Request Body:__\n\nThe body of the request should contain only the fields you’re updating.',
    successDescription: 'Successfully updated the custom reward.',
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      id: z.string(),
      title: z
        .string()
        .meta({
          description:
            'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
        })
        .exactOptional(),
      prompt: z
        .string()
        .meta({
          description:
            'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
        })
        .exactOptional(),
      cost: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The cost of the reward, in channel points. The minimum is 1 point.' })
        .exactOptional(),
      background_color: z
        .string()
        .meta({
          description:
            'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
        })
        .exactOptional(),
      is_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
        })
        .exactOptional(),
      is_user_input_required: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
        })
        .exactOptional(),
      is_max_per_stream_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
        })
        .exactOptional(),
      max_per_stream: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
        })
        .exactOptional(),
      is_max_per_user_per_stream_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
        })
        .exactOptional(),
      max_per_user_per_stream: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
        })
        .exactOptional(),
      is_global_cooldown_enabled: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
        })
        .exactOptional(),
      global_cooldown_seconds: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
        })
        .exactOptional(),
      is_paused: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
        })
        .exactOptional(),
      should_redemptions_skip_request_queue: z
        .boolean()
        .meta({
          description:
            'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateCustomRewardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelPointsCustomRewardsRedemptions = os
  .route({
    method: 'GET',
    path: '/channel_points/custom_rewards/redemptions',
    tags: ['Channel Points'],
    summary: 'Gets a list of redemptions for a custom reward.',
    description:
      'Gets a list of redemptions for the specified custom reward. The app used to create the reward is the only app that may get the redemptions.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
    successDescription: 'Successfully retrieved the list of redeemed custom rewards.',
  })
  .input(
    z.object({
      broadcaster_id: z.string(),
      reward_id: z.string(),
      status: z.enum(['CANCELED', 'FULFILLED', 'UNFULFILLED']).exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort: z.enum(['OLDEST', 'NEWEST']).exactOptional(),
      after: z.string().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(GetCustomRewardRedemptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelPointsCustomRewardsRedemptions = os
  .route({
    method: 'PATCH',
    path: '/channel_points/custom_rewards/redemptions',
    tags: ['Channel Points'],
    summary: 'Updates a redemption’s status.',
    description:
      'Updates a redemption’s status. You may update a redemption only if its status is UNFULFILLED. The app used to create the reward is the only app that may update the redemption.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
    successDescription: 'Successfully updated the redemption’s status.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      broadcaster_id: z.string(),
      reward_id: z.string(),
      status: z
        .enum(['CANCELED', 'FULFILLED'])
        .meta({
          description:
            'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
        }),
    }),
  )
  .output(UpdateRedemptionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
