import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const lookupRouter = t.router({
  getLookupMd5Md5: t.procedure.input(z.object({ md5: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupSha1Sha1: t.procedure.input(z.object({ sha1: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupSha256Sha256: t.procedure.input(z.object({ sha256: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
