import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateCustomRewardsResponseSchema,
  GetCustomRewardRedemptionResponseSchema,
  GetCustomRewardResponseSchema,
  UpdateCustomRewardResponseSchema,
  UpdateRedemptionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelPointsRouter = t.router({
  getChannelPointsCustomRewards: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        only_manageable_rewards: z.boolean().exactOptional(),
      }),
    )
    .output(GetCustomRewardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelPointsCustomRewards: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelPointsCustomRewards: t.procedure
    .input(z.object({ broadcaster_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelPointsCustomRewards: t.procedure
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
          .meta({
            description: 'The cost of the reward, in channel points. The minimum is 1 point.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelPointsCustomRewardsRedemptions: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        reward_id: z.string(),
        status: z.enum(['CANCELED', 'FULFILLED', 'UNFULFILLED']).exactOptional(),
        id: z.array(z.string()).exactOptional(),
        sort: z.enum(['OLDEST', 'NEWEST']).exactOptional(),
        after: z.string().exactOptional(),
        first: z.int32().exactOptional(),
      }),
    )
    .output(GetCustomRewardRedemptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelPointsCustomRewardsRedemptions: t.procedure
    .input(
      z.object({
        id: z.array(z.string()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
