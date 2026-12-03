import { initTRPC, TRPCError } from '@trpc/server'
import { InfoSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(InfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
