import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ParsedMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const parsedMatchesRouter = t.router({
  getParsedMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          less_than_match_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ParsedMatchesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
