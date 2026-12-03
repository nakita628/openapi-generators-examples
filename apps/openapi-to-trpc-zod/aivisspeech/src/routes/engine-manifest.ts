import { initTRPC, TRPCError } from '@trpc/server'
import { EngineManifestSchema } from '../components'

const t = initTRPC.create()

export const engineManifestRouter = t.router({
  getEngineManifest: t.procedure.output(EngineManifestSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
