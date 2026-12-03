import { initTRPC, TRPCError } from '@trpc/server'
import { GenesisContentSchema } from '../components'

const t = initTRPC.create()

export const genesisRouter = t.router({
  getGenesis: t.procedure.output(GenesisContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
