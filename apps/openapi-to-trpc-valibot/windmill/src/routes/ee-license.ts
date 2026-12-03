import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const eeLicenseRouter = t.router({
  getEeLicense: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
