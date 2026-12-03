import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  postIntermediatePathAuthorizableIdKsHtml: t.procedure
    .input(
      v.object({
        intermediatePath: v.string(),
        authorizableId: v.string(),
        ':operation': v.optional(v.string()),
        currentPassword: v.optional(v.string()),
        newPassword: v.optional(v.string()),
        rePassword: v.optional(v.string()),
        keyPassword: v.optional(v.string()),
        keyStorePass: v.optional(v.string()),
        alias: v.optional(v.string()),
        newAlias: v.optional(v.string()),
        removeAlias: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKsJson: t.procedure
    .input(v.object({ intermediatePath: v.string(), authorizableId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: t.procedure
    .input(v.object({ intermediatePath: v.string(), authorizableId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPath: t.procedure
    .input(v.object({ path: v.string(), 'jcr:primaryType': v.string(), ':name': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathName: t.procedure.input(v.object({ path: v.string(), name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPathName: t.procedure
    .input(
      v.object({
        path: v.string(),
        name: v.string(),
        ':operation': v.optional(v.string()),
        deleteAuthorizable: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePathName: t.procedure
    .input(v.object({ path: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPathNameRwHtml: t.procedure
    .input(v.object({ path: v.string(), name: v.string(), addMembers: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
