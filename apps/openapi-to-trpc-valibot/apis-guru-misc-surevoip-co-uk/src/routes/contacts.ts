import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
