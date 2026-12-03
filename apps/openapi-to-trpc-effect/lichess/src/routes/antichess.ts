import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const antichessRouter = t.router({
  getAntichess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fen: Schema.String })))
    .output(Schema.toStandardSchemaV1(TablebaseJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
