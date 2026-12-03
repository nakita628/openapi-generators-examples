import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdResponseSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
        'filter[username]': z.string().exactOptional(),
        'filter[email]': z.string().exactOptional(),
        'filter[user_group]': z.string().exactOptional(),
        'filter[enabled]': z.boolean().exactOptional(),
      }),
    )
    .output(UserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserCreateSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.uuid() }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(z.object({ userId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserId: t.procedure
    .input(
      z.object({
        userId: z.uuid(),
        partid: z.int().exactOptional(),
        email: z.string().exactOptional(),
        password: z.string().exactOptional(),
        name: z.string().meta({ description: 'Display name (users.full_name)' }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        department: z.string().exactOptional(),
        user_group: z.string().exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
