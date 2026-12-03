import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SearchResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
