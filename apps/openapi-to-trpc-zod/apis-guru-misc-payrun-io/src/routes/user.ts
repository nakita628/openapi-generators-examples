import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinkCollectionSchema, TagSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const UserRouter = t.router({
  getUserUserId: t.procedure
    .input(z.object({ UserId: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(z.object({ UserId: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure.input(z.object({ UserId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserUserId: t.procedure
    .input(z.object({ UserId: z.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPermissions: t.procedure
    .input(z.object({ UserId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTagTagId: t.procedure
    .input(z.object({ UserId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIdTagTagId: t.procedure
    .input(z.object({ UserId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdTagTagId: t.procedure
    .input(z.object({ UserId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTags: t.procedure
    .input(z.object({ UserId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
