import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RoleSchema,
  UserCollectionItemSchema,
  UserCollectionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(UserCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserCollectionItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure.input(z.object({ username: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        update_mask: z.array(z.string()).exactOptional(),
        body: UserSchema,
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
