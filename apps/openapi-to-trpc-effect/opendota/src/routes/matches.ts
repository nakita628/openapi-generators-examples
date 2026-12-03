import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MatchResponseSchema } from '../components'

const t = initTRPC.create()

export const matchesRouter = t.router({
  getMatchesMatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ match_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(MatchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
