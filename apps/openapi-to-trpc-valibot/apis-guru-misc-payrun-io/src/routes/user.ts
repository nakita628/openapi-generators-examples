import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinkCollectionSchema, TagSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const UserRouter = t.router({
  getUserUserId: t.procedure
    .input(v.object({ UserId: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(v.object({ UserId: v.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure.input(v.object({ UserId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserUserId: t.procedure
    .input(v.object({ UserId: v.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPermissions: t.procedure
    .input(v.object({ UserId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTagTagId: t.procedure
    .input(v.object({ UserId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIdTagTagId: t.procedure
    .input(v.object({ UserId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdTagTagId: t.procedure
    .input(v.object({ UserId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTags: t.procedure
    .input(v.object({ UserId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
