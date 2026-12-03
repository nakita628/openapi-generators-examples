import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema, PostUsersSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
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
    .input(z.object({ userId: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsUsersUserId: t.procedure
    .input(z.object({ userId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        avatar: z.string().max(131072).nullable().exactOptional(),
        metadata: z.object({}).exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
