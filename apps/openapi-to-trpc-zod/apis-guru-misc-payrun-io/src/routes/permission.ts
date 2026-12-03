import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinkCollectionSchema, PermissionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const PermissionRouter = t.router({
  getPermissionPermissionId: t.procedure
    .input(z.object({ PermissionId: z.string() }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionId: t.procedure
    .input(z.object({ PermissionId: z.string() }))
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionId: t.procedure
    .input(z.object({ PermissionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionPermissionId: t.procedure
    .input(z.object({ PermissionId: z.string() }))
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTagTagId: t.procedure
    .input(z.object({ PermissionId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionIdTagTagId: t.procedure
    .input(z.object({ PermissionId: z.string(), TagId: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionIdTagTagId: t.procedure
    .input(z.object({ PermissionId: z.string(), TagId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTags: t.procedure
    .input(z.object({ PermissionId: z.string() }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
