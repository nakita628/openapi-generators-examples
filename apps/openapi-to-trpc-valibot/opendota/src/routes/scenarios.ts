import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ScenarioItemTimingsResponseSchema,
  ScenarioLaneRolesResponseSchema,
  ScenarioMiscResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosItemTimings: t.procedure
    .input(v.partial(v.object({ item: v.string(), hero_id: v.pipe(v.number(), v.integer()) })))
    .output(v.array(ScenarioItemTimingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosLaneRoles: t.procedure
    .input(v.partial(v.object({ lane_role: v.string(), hero_id: v.pipe(v.number(), v.integer()) })))
    .output(v.array(ScenarioLaneRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosMisc: t.procedure
    .input(v.partial(v.object({ scenario: v.string() })))
    .output(v.array(ScenarioMiscResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
