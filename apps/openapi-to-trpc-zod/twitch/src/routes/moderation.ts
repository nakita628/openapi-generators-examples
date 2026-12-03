import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        broadcaster_id: z.string(),
        data: z
          .array(
            z.object({
              msg_id: z
                .string()
                .meta({
                  description:
                    'A caller-defined ID used to correlate this message with the same message in the response.',
                }),
              msg_text: z.string().meta({ description: 'The message to check.' }),
            }),
          )
          .meta({
            description:
              'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
          }),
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
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string() }))
    .output(GetAutoModSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationAutomodSettings: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        aggression: z
          .int32()
          .meta({ description: 'The Automod level for hostility involving aggression.' })
          .exactOptional(),
        bullying: z
          .int32()
          .meta({
            description: 'The Automod level for hostility involving name calling or insults.',
          })
          .exactOptional(),
        disability: z
          .int32()
          .meta({ description: 'The Automod level for discrimination against disability.' })
          .exactOptional(),
        misogyny: z
          .int32()
          .meta({ description: 'The Automod level for discrimination against women.' })
          .exactOptional(),
        overall_level: z
          .int32()
          .meta({ description: 'The default AutoMod level for the broadcaster.' })
          .exactOptional(),
        race_ethnicity_or_religion: z
          .int32()
          .meta({ description: 'The Automod level for racial discrimination.' })
          .exactOptional(),
        sex_based_terms: z
          .int32()
          .meta({ description: 'The Automod level for sexual content.' })
          .exactOptional(),
        sexuality_sex_or_gender: z
          .int32()
          .meta({
            description: 'The AutoMod level for discrimination based on sexuality, sex, or gender.',
          })
          .exactOptional(),
        swearing: z
          .int32()
          .meta({ description: 'The Automod level for profanity.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAutoModSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBanned: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        user_id: z.array(z.string()).exactOptional(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(GetBannedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBans: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        data: z
          .object({
            user_id: z
              .string()
              .meta({ description: 'The ID of the user to ban or put in a timeout.' }),
            duration: z
              .int32()
              .meta({
                description:
                  'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
              })
              .exactOptional(),
            reason: z
              .string()
              .meta({
                description:
                  'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Identifies the user and type of ban.' }),
      }),
    )
    .output(BanUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBans: t.procedure
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string(), user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationUnbanRequests: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        status: z.string(),
        user_id: z.string().exactOptional(),
        after: z.string().exactOptional(),
        first: z.int32().exactOptional(),
      }),
    )
    .output(GetUnbanRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModerationUnbanRequests: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        unban_request_id: z.string(),
        status: z.string(),
        resolution_text: z.string().exactOptional(),
      }),
    )
    .output(ResolveUnbanRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBlockedTerms: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetBlockedTermsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBlockedTerms: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        text: z
          .string()
          .meta({
            description:
              'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
          }),
      }),
    )
    .output(AddBlockedTermResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBlockedTerms: t.procedure
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationChat: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        message_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationChannels: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        after: z.string().exactOptional(),
        first: z.int32().exactOptional(),
      }),
    )
    .output(GetModeratedChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationModerators: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        user_id: z.array(z.string()).exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationModerators: t.procedure
    .input(z.object({ broadcaster_id: z.string(), user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationModerators: t.procedure
    .input(z.object({ broadcaster_id: z.string(), user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationShieldMode: t.procedure
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string() }))
    .output(GetShieldModeStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationShieldMode: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        is_active: z
          .boolean()
          .meta({
            description:
              'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
          }),
      }),
    )
    .output(UpdateShieldModeStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationWarnings: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        data: z
          .object({
            user_id: z.string().meta({ description: 'The ID of the twitch user to be warned.' }),
            reason: z
              .string()
              .meta({ description: 'A custom reason for the warning. **Max 500 chars.**' }),
          })
          .meta({ description: 'A list that contains information about the warning.' }),
      }),
    )
    .output(WarnChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationSuspiciousUsers: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        user_id: z
          .string()
          .meta({ description: 'The ID of the user being given the suspicious status.' }),
        status: z
          .enum(['ACTIVE_MONITORING', 'RESTRICTED'])
          .meta({
            description:
              'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
          }),
      }),
    )
    .output(AddSuspiciousStatusToChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationSuspiciousUsers: t.procedure
    .input(z.object({ broadcaster_id: z.string(), moderator_id: z.string(), user_id: z.string() }))
    .output(RemoveSuspiciousStatusFromChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
