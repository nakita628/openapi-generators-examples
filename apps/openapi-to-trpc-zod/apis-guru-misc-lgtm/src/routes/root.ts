import { initTRPC, TRPCError } from '@trpc/server'
import { VersionSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(VersionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
