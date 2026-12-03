import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(v.array(v.string())),
        only_manageable_rewards: v.optional(v.boolean()),
      }),
    )
    .output(GetCustomRewardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelPointsCustomRewards: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        title: v.pipe(
          v.string(),
          v.description(
            'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
          ),
        ),
        cost: v.pipe(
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
          v.description('The cost of the reward, in Channel Points. The minimum is 1 point.'),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
            ),
          ),
        ),
        is_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
            ),
          ),
        ),
        background_color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
            ),
          ),
        ),
        is_user_input_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
            ),
          ),
        ),
        is_max_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
            ),
          ),
        ),
        max_per_stream: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
            ),
          ),
        ),
        is_max_per_user_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
            ),
          ),
        ),
        max_per_user_per_stream: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
            ),
          ),
        ),
        is_global_cooldown_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
            ),
          ),
        ),
        global_cooldown_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
            ),
          ),
        ),
        should_redemptions_skip_request_queue: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCustomRewardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelPointsCustomRewards: t.procedure
    .input(v.object({ broadcaster_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelPointsCustomRewards: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.string(),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
            ),
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
            ),
          ),
        ),
        cost: v.optional(
          v.pipe(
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
            v.description('The cost of the reward, in channel points. The minimum is 1 point.'),
          ),
        ),
        background_color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
            ),
          ),
        ),
        is_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
            ),
          ),
        ),
        is_user_input_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
            ),
          ),
        ),
        is_max_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
            ),
          ),
        ),
        max_per_stream: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
            ),
          ),
        ),
        is_max_per_user_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
            ),
          ),
        ),
        max_per_user_per_stream: v.optional(
          v.pipe(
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
            v.description(
              'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
            ),
          ),
        ),
        is_global_cooldown_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
            ),
          ),
        ),
        global_cooldown_seconds: v.optional(
          v.pipe(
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
            v.description(
              'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
            ),
          ),
        ),
        is_paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
            ),
          ),
        ),
        should_redemptions_skip_request_queue: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateCustomRewardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelPointsCustomRewardsRedemptions: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        reward_id: v.string(),
        status: v.optional(v.picklist(['CANCELED', 'FULFILLED', 'UNFULFILLED'])),
        id: v.optional(v.array(v.string())),
        sort: v.optional(v.picklist(['OLDEST', 'NEWEST'])),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(GetCustomRewardRedemptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelPointsCustomRewardsRedemptions: t.procedure
    .input(
      v.object({
        id: v.array(v.string()),
        broadcaster_id: v.string(),
        reward_id: v.string(),
        status: v.pipe(
          v.picklist(['CANCELED', 'FULFILLED']),
          v.description(
            'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
          ),
        ),
      }),
    )
    .output(UpdateRedemptionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
