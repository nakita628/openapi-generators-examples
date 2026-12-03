import { initTRPC, TRPCError } from '@trpc/server'
import { APIsSchema } from '../components'

const t = initTRPC.create()

export const listJsonRouter = t.router({
  getListJson: t.procedure.output(APIsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
