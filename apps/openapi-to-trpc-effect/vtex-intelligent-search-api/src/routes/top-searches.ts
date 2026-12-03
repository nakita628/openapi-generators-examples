import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TopSearchesSchema } from '../components'

const t = initTRPC.create()

export const topSearchesRouter = t.router({
  getTopSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ locale: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopSearchesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
