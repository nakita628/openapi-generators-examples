import { initTRPC, TRPCError } from '@trpc/server'
import { VersionResponseSchema } from '../components'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure.output(VersionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
