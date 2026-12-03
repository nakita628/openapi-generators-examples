import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxyAnyPath: t.procedure
    .input(v.object({ anyPath: v.string(), $ANY_QUERY_PARAMS: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProxyAnyPath: t.procedure
    .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProxyAnyPath: t.procedure
    .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProxyAnyPath: t.procedure
    .input(v.object({ anyPath: v.string(), $ANY_QUERY_PARAMS: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProxyAnyPath: t.procedure
    .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
