import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DistrictRankingSchema,
  EventSchema,
  EventSimpleSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

const t = initTRPC.create()

export const districtRouter = t.router({
  getDistrictDistrictKeyEvents: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsKeys: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(z.string()).meta({ description: 'Array of Event Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsSimple: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyRankings: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(DistrictRankingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeams: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsKeys: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(z.string()).meta({ description: 'Array of Team Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsSimple: t.procedure
    .input(z.object({ district_key: z.string() }))
    .output(z.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
