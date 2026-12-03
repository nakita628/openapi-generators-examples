import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const PermissionsRouter = t.router({
  getPermissions: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPermissions: t.procedure.output(LinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPermissionsTagTagId: t.procedure
    .input(v.object({ TagId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionsTags: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
