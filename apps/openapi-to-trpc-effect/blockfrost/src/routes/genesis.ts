import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenesisContentSchema } from '../components'

const t = initTRPC.create()

export const genesisRouter = t.router({
  getGenesis: t.procedure.output(Schema.toStandardSchemaV1(GenesisContentSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
