import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          data: Schema.Array(
            Schema.Struct({
              msg_id: Schema.String.annotate({
                description:
                  'A caller-defined ID used to correlate this message with the same message in the response.',
              }),
              msg_text: Schema.String.annotate({ description: 'The message to check.' }),
            }),
          ).annotate({
            description:
              'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckAutoModStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationAutomodMessage: t.procedure
    .input(Schema.toStandardSchemaV1(ManageHeldAutoModMessagesBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationAutomodSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAutoModSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationAutomodSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          aggression: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for hostility involving aggression.',
            }),
          ),
          bullying: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for hostility involving name calling or insults.',
            }),
          ),
          disability: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for discrimination against disability.',
            }),
          ),
          misogyny: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for discrimination against women.',
            }),
          ),
          overall_level: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The default AutoMod level for the broadcaster.',
            }),
          ),
          race_ethnicity_or_religion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for racial discrimination.',
            }),
          ),
          sex_based_terms: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for sexual content.',
            }),
          ),
          sexuality_sex_or_gender: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The AutoMod level for discrimination based on sexuality, sex, or gender.',
            }),
          ),
          swearing: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The Automod level for profanity.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAutoModSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBanned: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBannedUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          data: Schema.Struct({
            user_id: Schema.String.annotate({
              description: 'The ID of the user to ban or put in a timeout.',
            }),
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
              }),
            ),
            reason: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
              }),
            ),
          }).annotate({ description: 'Identifies the user and type of ban.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BanUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationUnbanRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          status: Schema.String,
          user_id: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUnbanRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModerationUnbanRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          unban_request_id: Schema.String,
          status: Schema.String,
          resolution_text: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResolveUnbanRequestsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationBlockedTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBlockedTermsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationBlockedTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          text: Schema.String.annotate({
            description:
              'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddBlockedTermResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationBlockedTerms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          message_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetModeratedChannelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          user_id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetModeratorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModerationShieldMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcaster_id: Schema.String, moderator_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetShieldModeStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putModerationShieldMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          is_active: Schema.Boolean.annotate({
            description:
              'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateShieldModeStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationWarnings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          data: Schema.Struct({
            user_id: Schema.String.annotate({
              description: 'The ID of the twitch user to be warned.',
            }),
            reason: Schema.String.annotate({
              description: 'A custom reason for the warning. **Max 500 chars.**',
            }),
          }).annotate({ description: 'A list that contains information about the warning.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WarnChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModerationSuspiciousUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String.annotate({
            description: 'The ID of the user being given the suspicious status.',
          }),
          status: Schema.Literals(['ACTIVE_MONITORING', 'RESTRICTED']).annotate({
            description:
              'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddSuspiciousStatusToChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModerationSuspiciousUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          moderator_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveSuspiciousStatusFromChatUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
