import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example14Schema } from '../components'

const t = initTRPC.create()

export const supportedTimezonesRouter = t.router({
  getSupportedTimezones: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Example14Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
