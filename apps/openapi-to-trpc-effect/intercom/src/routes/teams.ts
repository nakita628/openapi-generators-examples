import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TeamListSchema, TeamMetricListSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(Schema.toStandardSchemaV1(TeamListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          idle_threshold: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1800)))
            .annotate({ jsonSchemaExamples: [1800] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMetricListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
