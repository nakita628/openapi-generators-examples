import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChannelSchema,
  ConversationIdSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  TimestampSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            href: Schema.optionalKey(HrefUserSchema),
            id: Schema.optionalKey(UserIdSchema),
            name: Schema.optionalKey(NameUserSchema),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameUserSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameUserSchema),
        }).annotate({ description: 'Create a Member in invite state ' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          href: Schema.optionalKey(HrefUserSchema),
          id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
              ],
            }),
          ),
          id: Schema.optionalKey(UserIdSchema),
          name: Schema.optionalKey(NameUserSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          channels: Schema.optionalKey(ChannelSchema),
          display_name: Schema.optionalKey(DisplayNameUserSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameUserSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          href: Schema.optionalKey(HrefUserSchema),
          id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdConversations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            display_name: Schema.optionalKey(DisplayNameSchema),
            href: Schema.optionalKey(HrefSchema),
            id: Schema.optionalKey(ConversationIdSchema),
            image_url: Schema.optionalKey(ImageUrlSchema),
            member_id: Schema.optionalKey(MemberIdSchema),
            name: Schema.optionalKey(NameConversationSchema),
            sequence_number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "the id of the last event of the conversation (event's id is an incremental number",
                jsonSchemaExamples: ['123'],
              }),
            ),
            state: Schema.optionalKey(MemberStateSchema),
            timestamp: Schema.optionalKey(
              Schema.Struct({ created: Schema.optionalKey(TimestampSchema) }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
