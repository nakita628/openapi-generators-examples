import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const serviceInformationRouter = t.router({
  getServiceInformation: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
