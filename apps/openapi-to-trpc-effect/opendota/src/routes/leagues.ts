import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LeagueObjectResponseSchema,
  MatchObjectResponseSchema,
  TeamObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const leaguesRouter = t.router({
  getLeagues: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LeagueObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ league_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LeagueObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ league_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(MatchObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatchIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ league_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ league_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TeamObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
