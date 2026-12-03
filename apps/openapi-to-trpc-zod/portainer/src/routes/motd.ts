import { initTRPC, TRPCError } from '@trpc/server'
import { MotdMotdSchema } from '../components'

const t = initTRPC.create()

export const motdRouter = t.router({
  getMotd: t.procedure.output(MotdMotdSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
