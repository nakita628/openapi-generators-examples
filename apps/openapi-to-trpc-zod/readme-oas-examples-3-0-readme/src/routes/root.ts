import { initTRPC, TRPCError } from '@trpc/server'
import { CondensedProjectDataSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(CondensedProjectDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
