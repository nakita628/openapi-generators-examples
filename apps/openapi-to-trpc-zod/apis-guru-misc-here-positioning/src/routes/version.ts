import { initTRPC, TRPCError } from '@trpc/server'
import { ApiVersionSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.output(ApiVersionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
