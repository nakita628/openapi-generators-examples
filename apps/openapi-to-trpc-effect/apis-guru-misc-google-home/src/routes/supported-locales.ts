import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example15Schema } from '../components'

const t = initTRPC.create()

export const supportedLocalesRouter = t.router({
  getSupportedLocales: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Example15Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
