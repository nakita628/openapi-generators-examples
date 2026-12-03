import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  postIntermediatePathAuthorizableIdKsHtml: t.procedure
    .input(
      z.object({
        intermediatePath: z.string(),
        authorizableId: z.string(),
        ':operation': z.string().exactOptional(),
        currentPassword: z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        keyStorePass: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        newAlias: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKsJson: t.procedure
    .input(z.object({ intermediatePath: z.string(), authorizableId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntermediatePathAuthorizableIdKeystoreStoreP12: t.procedure
    .input(z.object({ intermediatePath: z.string(), authorizableId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPath: t.procedure
    .input(z.object({ path: z.string(), 'jcr:primaryType': z.string(), ':name': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPathName: t.procedure.input(z.object({ path: z.string(), name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPathName: t.procedure
    .input(
      z.object({
        path: z.string(),
        name: z.string(),
        ':operation': z.string().exactOptional(),
        deleteAuthorizable: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePathName: t.procedure
    .input(z.object({ path: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPathNameRwHtml: t.procedure
    .input(z.object({ path: z.string(), name: z.string(), addMembers: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
