import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example114Schema } from '../components'

const t = initTRPC.create()

export const scanResultsRouter = t.router({
  getScanResults: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Example114Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
