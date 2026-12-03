import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxyAnyPath: t.procedure
    .input(z.object({ anyPath: z.string(), $ANY_QUERY_PARAMS: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProxyAnyPath: t.procedure
    .input(z.object({ anyPath: z.string(), $ANY_BODY_PARAMS: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProxyAnyPath: t.procedure
    .input(z.object({ anyPath: z.string(), $ANY_BODY_PARAMS: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProxyAnyPath: t.procedure
    .input(z.object({ anyPath: z.string(), $ANY_QUERY_PARAMS: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProxyAnyPath: t.procedure
    .input(z.object({ anyPath: z.string(), $ANY_BODY_PARAMS: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
