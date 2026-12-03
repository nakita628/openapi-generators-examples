import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ district_key: v.string() }))
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsKeys: t.procedure
    .input(v.object({ district_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsSimple: t.procedure
    .input(v.object({ district_key: v.string() }))
    .output(v.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyRankings: t.procedure
    .input(v.object({ district_key: v.string() }))
    .output(v.array(DistrictRankingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeams: t.procedure
    .input(v.object({ district_key: v.string() }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsKeys: t.procedure
    .input(v.object({ district_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsSimple: t.procedure
    .input(v.object({ district_key: v.string() }))
    .output(v.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
