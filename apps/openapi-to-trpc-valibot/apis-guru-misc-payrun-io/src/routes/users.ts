import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsers: t.procedure.output(LinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTagTagId: t.procedure
    .input(v.object({ TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTags: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
