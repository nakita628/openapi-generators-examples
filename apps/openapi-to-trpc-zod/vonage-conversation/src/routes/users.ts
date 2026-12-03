import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.array(
        z.object({
          href: HrefUserSchema.exactOptional(),
          id: UserIdSchema.exactOptional(),
          name: NameUserSchema.exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z
        .object({
          display_name: DisplayNameUserSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          name: NameUserSchema.exactOptional(),
        })
        .meta({ description: 'Create a Member in invite state ' }),
    )
    .output(z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(
      z.object({
        href: z
          .string()
          .meta({
            examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
          })
          .exactOptional(),
        id: UserIdSchema.exactOptional(),
        name: NameUserSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.string(),
        channels: ChannelSchema.exactOptional(),
        display_name: DisplayNameUserSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameUserSchema.exactOptional(),
      }),
    )
    .output(z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdConversations: t.procedure
    .input(z.object({ user_id: z.string() }))
    .output(
      z.array(
        z.object({
          display_name: DisplayNameSchema.exactOptional(),
          href: HrefSchema.exactOptional(),
          id: ConversationIdSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          member_id: MemberIdSchema.exactOptional(),
          name: NameConversationSchema.exactOptional(),
          sequence_number: z
            .int()
            .meta({
              description:
                "the id of the last event of the conversation (event's id is an incremental number",
              examples: ['123'],
            })
            .exactOptional(),
          state: MemberStateSchema.exactOptional(),
          timestamp: z.object({ created: TimestampSchema.exactOptional() }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
