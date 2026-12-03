import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersUserIDPassword: t.procedure
    .input(z.object({ userID: z.string(), password: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIDPassword: t.procedure
    .input(z.object({ userID: z.string(), password: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        after: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserID: t.procedure
    .input(z.object({ userID: z.string() }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserID: t.procedure.input(z.object({ userID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserID: t.procedure
    .input(
      z.object({
        userID: z.string(),
        id: z.string().meta({ description: 'The user ID.', readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The user name.' }),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({ description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n' })
          .exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
