import { initTRPC, TRPCError } from '@trpc/server'
import { AdminWithAppSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(AdminWithAppSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
