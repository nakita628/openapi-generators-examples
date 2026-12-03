import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.array(
        v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema, name: NameUserSchema })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            display_name: DisplayNameUserSchema,
            image_url: ImageUrlSchema,
            name: NameUserSchema,
          }),
        ),
        v.description('Create a Member in invite state '),
      ),
    )
    .output(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(
      v.partial(
        v.object({
          href: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
              ],
            }),
          ),
          id: UserIdSchema,
          name: NameUserSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.string(),
        channels: v.optional(ChannelSchema),
        display_name: v.optional(DisplayNameUserSchema),
        image_url: v.optional(ImageUrlSchema),
        name: v.optional(NameUserSchema),
      }),
    )
    .output(v.partial(v.object({ href: HrefUserSchema, id: UserIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdConversations: t.procedure
    .input(v.object({ user_id: v.string() }))
    .output(
      v.array(
        v.partial(
          v.object({
            display_name: DisplayNameSchema,
            href: HrefSchema,
            id: ConversationIdSchema,
            image_url: ImageUrlSchema,
            member_id: MemberIdSchema,
            name: NameConversationSchema,
            sequence_number: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "the id of the last event of the conversation (event's id is an incremental number",
              ),
              v.metadata({ examples: ['123'] }),
            ),
            state: MemberStateSchema,
            timestamp: v.partial(v.object({ created: TimestampSchema })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
