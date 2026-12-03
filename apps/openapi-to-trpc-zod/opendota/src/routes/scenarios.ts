import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ScenarioItemTimingsResponseSchema,
  ScenarioLaneRolesResponseSchema,
  ScenarioMiscResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosItemTimings: t.procedure
    .input(z.object({ item: z.string().exactOptional(), hero_id: z.int().exactOptional() }))
    .output(z.array(ScenarioItemTimingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosLaneRoles: t.procedure
    .input(z.object({ lane_role: z.string().exactOptional(), hero_id: z.int().exactOptional() }))
    .output(z.array(ScenarioLaneRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScenariosMisc: t.procedure
    .input(z.object({ scenario: z.string().exactOptional() }))
    .output(z.array(ScenarioMiscResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
