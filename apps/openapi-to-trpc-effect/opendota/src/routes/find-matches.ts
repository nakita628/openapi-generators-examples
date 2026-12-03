import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const findMatchesRouter = t.router({
  getFindMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamA: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          teamB: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
