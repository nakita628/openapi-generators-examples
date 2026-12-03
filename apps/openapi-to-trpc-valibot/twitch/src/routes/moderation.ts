import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddBlockedTermResponseSchema,
  AddSuspiciousStatusToChatUserResponseSchema,
  BanUserResponseSchema,
  CheckAutoModStatusResponseSchema,
  GetAutoModSettingsResponseSchema,
  GetBannedUsersResponseSchema,
  GetBlockedTermsResponseSchema,
  GetModeratedChannelsResponseSchema,
  GetModeratorsResponseSchema,
  GetShieldModeStatusResponseSchema,
  GetUnbanRequestsResponseSchema,
  ManageHeldAutoModMessagesBodySchema,
  RemoveSuspiciousStatusFromChatUserResponseSchema,
  ResolveUnbanRequestsResponseSchema,
  UpdateAutoModSettingsResponseSchema,
  UpdateShieldModeStatusResponseSchema,
  WarnChatUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const moderationRouter = t.router({
  postModerationEnforcementsStatus: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        data: v.pipe(
          v.array(
            v.object({
              msg_id: v.pipe(
                v.string(),
                v.description(
                  'A caller-defined ID used to correlate this message with the same message in the response.',
                ),
              ),
              msg_text: v.pipe(v.string(), v.description('The message to check.')),
            }),
          ),
          v.description(
            'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
          ),
        ),
      }),
    )
    .output(CheckAutoModStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationAutomodMessage: t.procedure
    .input(ManageHeldAutoModMessagesBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationAutomodSettings: t.procedure
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetAutoModSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationAutomodSettings: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        aggression: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for hostility involving aggression.'),
          ),
        ),
        bullying: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for hostility involving name calling or insults.'),
          ),
        ),
        disability: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for discrimination against disability.'),
          ),
        ),
        misogyny: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for discrimination against women.'),
          ),
        ),
        overall_level: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The default AutoMod level for the broadcaster.'),
          ),
        ),
        race_ethnicity_or_religion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for racial discrimination.'),
          ),
        ),
        sex_based_terms: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for sexual content.'),
          ),
        ),
        sexuality_sex_or_gender: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The AutoMod level for discrimination based on sexuality, sex, or gender.',
            ),
          ),
        ),
        swearing: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for profanity.'),
          ),
        ),
      }),
    )
    .output(UpdateAutoModSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBanned: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(v.array(v.string())),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetBannedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBans: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        data: v.pipe(
          v.object({
            user_id: v.pipe(
              v.string(),
              v.description('The ID of the user to ban or put in a timeout.'),
            ),
            duration: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
                ),
              ),
            ),
            reason: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
                ),
              ),
            ),
          }),
          v.description('Identifies the user and type of ban.'),
        ),
      }),
    )
    .output(BanUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBans: t.procedure
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationUnbanRequests: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        status: v.string(),
        user_id: v.optional(v.string()),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(GetUnbanRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModerationUnbanRequests: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        unban_request_id: v.string(),
        status: v.string(),
        resolution_text: v.optional(v.string()),
      }),
    )
    .output(ResolveUnbanRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBlockedTerms: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetBlockedTermsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBlockedTerms: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        text: v.pipe(
          v.string(),
          v.description(
            'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
          ),
        ),
      }),
    )
    .output(AddBlockedTermResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBlockedTerms: t.procedure
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationChat: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationChannels: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(GetModeratedChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationModerators: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(v.array(v.string())),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationModerators: t.procedure
    .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationModerators: t.procedure
    .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationShieldMode: t.procedure
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetShieldModeStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationShieldMode: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        is_active: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
          ),
        ),
      }),
    )
    .output(UpdateShieldModeStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationWarnings: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        data: v.pipe(
          v.object({
            user_id: v.pipe(v.string(), v.description('The ID of the twitch user to be warned.')),
            reason: v.pipe(
              v.string(),
              v.description('A custom reason for the warning. **Max 500 chars.**'),
            ),
          }),
          v.description('A list that contains information about the warning.'),
        ),
      }),
    )
    .output(WarnChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationSuspiciousUsers: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        user_id: v.pipe(
          v.string(),
          v.description('The ID of the user being given the suspicious status.'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE_MONITORING', 'RESTRICTED']),
          v.description(
            'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
          ),
        ),
      }),
    )
    .output(AddSuspiciousStatusToChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationSuspiciousUsers: t.procedure
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }))
    .output(RemoveSuspiciousStatusFromChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
