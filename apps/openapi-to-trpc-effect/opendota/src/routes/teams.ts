import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TeamHeroesResponseSchema,
  TeamMatchObjectResponseSchema,
  TeamObjectResponseSchema,
  TeamPlayersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamObjectResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TeamObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TeamMatchObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPlayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TeamPlayersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdHeroes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TeamHeroesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
