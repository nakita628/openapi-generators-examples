import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptySchema, PostUsersSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(PostUsersSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsUsers: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsUsersUserId: t.procedure
    .input(v.object({ userId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.string(),
        avatar: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(131072)))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
