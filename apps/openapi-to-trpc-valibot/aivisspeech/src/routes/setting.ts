import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const settingRouter = t.router({
  getSetting: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
