import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ScenarioItemTimingsResponseSchema,
  ScenarioLaneRolesResponseSchema,
  ScenarioMiscResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosItemTimings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item: Schema.optionalKey(Schema.String),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScenarioItemTimingsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosLaneRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lane_role: Schema.optionalKey(Schema.String),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScenarioLaneRolesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosMisc: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ scenario: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScenarioMiscResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
