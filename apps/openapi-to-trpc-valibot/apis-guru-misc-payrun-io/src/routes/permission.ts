import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinkCollectionSchema, PermissionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const PermissionRouter = t.router({
  getPermissionPermissionId: t.procedure
    .input(v.object({ PermissionId: v.string() }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionId: t.procedure
    .input(v.object({ PermissionId: v.string() }))
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionId: t.procedure
    .input(v.object({ PermissionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionPermissionId: t.procedure
    .input(v.object({ PermissionId: v.string() }))
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTagTagId: t.procedure
    .input(v.object({ PermissionId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionIdTagTagId: t.procedure
    .input(v.object({ PermissionId: v.string(), TagId: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionIdTagTagId: t.procedure
    .input(v.object({ PermissionId: v.string(), TagId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTags: t.procedure
    .input(v.object({ PermissionId: v.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
