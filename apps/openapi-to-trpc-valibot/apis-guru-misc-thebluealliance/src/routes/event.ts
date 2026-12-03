import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AwardSchema,
  EliminationAllianceSchema,
  EventDistrictPointsSchema,
  EventInsightsSchema,
  EventOPRsSchema,
  EventPredictionsSchema,
  EventRankingSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  TeamEventStatusSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEventEventKey: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAlliances: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(EliminationAllianceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAwards: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyDistrictPoints: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventDistrictPointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyInsights: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventInsightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatches: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesKeys: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesSimple: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(MatchSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesTimeseries: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(v.pipe(v.string(), v.description('Match Key'))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyOprs: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventOPRsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyPredictions: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventPredictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyRankings: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventRankingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeySimple: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(EventSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeams: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsKeys: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsSimple: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(v.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsStatuses: t.procedure
    .input(v.object({ event_key: v.string() }))
    .output(
      v.pipe(
        v.record(v.string(), TeamEventStatusSchema),
        v.description(
          'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
