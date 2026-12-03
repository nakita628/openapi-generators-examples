import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['movies', 'shows']) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
