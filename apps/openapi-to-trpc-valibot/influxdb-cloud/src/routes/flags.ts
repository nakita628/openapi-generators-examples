import { initTRPC, TRPCError } from '@trpc/server'
import { FlagsSchema } from '../components'

const t = initTRPC.create()

export const flagsRouter = t.router({
  getFlags: t.procedure.output(FlagsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
