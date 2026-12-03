import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ event_key: z.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAlliances: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(EliminationAllianceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAwards: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyDistrictPoints: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(EventDistrictPointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyInsights: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(EventInsightsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatches: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesKeys: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(z.string()).meta({ description: 'Array of Match Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesSimple: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(MatchSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesTimeseries: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(z.string().meta({ description: 'Match Key' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyOprs: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(EventOPRsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyPredictions: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(EventPredictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyRankings: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(EventRankingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeySimple: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(EventSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeams: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsKeys: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(z.string()).meta({ description: 'Array of Team Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsSimple: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(z.array(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsStatuses: t.procedure
    .input(z.object({ event_key: z.string() }))
    .output(
      z
        .record(z.string(), TeamEventStatusSchema)
        .meta({
          description:
            'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
