import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const promoteChatMemberRouter = t.router({
  postPromoteChatMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          can_change_info: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the administrator can change chat title, photo and other settings',
            }),
          ),
          can_delete_messages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Pass True, if the administrator can delete messages of other users',
            }),
          ),
          can_edit_messages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
            }),
          ),
          can_invite_users: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Pass True, if the administrator can invite new users to the chat',
            }),
          ),
          can_pin_messages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Pass True, if the administrator can pin messages, supergroups only',
            }),
          ),
          can_post_messages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the administrator can create channel posts, channels only',
            }),
          ),
          can_promote_members: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
            }),
          ),
          can_restrict_members: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass True, if the administrator can restrict, ban or unban chat members',
            }),
          ),
          chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
            description:
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
          is_anonymous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Pass *True*, if the administrator's presence in the chat is hidden",
            }),
          ),
          user_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier of the target user',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
