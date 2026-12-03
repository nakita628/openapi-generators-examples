import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const checksumShaRouter = t.router({
  getChecksumSha: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
