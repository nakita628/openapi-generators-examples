import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AwardSchema,
  DistrictListSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  MediaSchema,
  TeamEventStatusSchema,
  TeamRobotSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamTeamKey: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyAwards: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyAwardsYear: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyDistricts: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(DistrictListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyAwards: t.procedure
    .input(z.object({ team_key: z.string(), event_key: z.string() }))
    .output(z.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatches: t.procedure
    .input(z.object({ team_key: z.string(), event_key: z.string() }))
    .output(z.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatchesKeys: t.procedure
    .input(z.object({ team_key: z.string(), event_key: z.string() }))
    .output(z.array(z.string()).meta({ description: 'Array of Match Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatchesSimple: t.procedure
    .input(z.object({ team_key: z.string(), event_key: z.string() }))
    .output(z.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyStatus: t.procedure
    .input(z.object({ team_key: z.string(), event_key: z.string() }))
    .output(TeamEventStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEvents: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsKeys: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(z.string()).meta({ description: 'Array of Event Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsSimple: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYear: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearKeys: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(z.string()).meta({ description: 'Array of Event Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearSimple: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearStatuses: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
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
  getTeamTeamKeyMatchesYear: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYearKeys: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(z.string()).meta({ description: 'Array of Match Keys' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYearSimple: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(MatchSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaTagMediaTag: t.procedure
    .input(z.object({ team_key: z.string(), media_tag: z.string() }))
    .output(z.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaTagMediaTagYear: t.procedure
    .input(z.object({ team_key: z.string(), media_tag: z.string(), year: z.int() }))
    .output(z.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaYear: t.procedure
    .input(z.object({ team_key: z.string(), year: z.int() }))
    .output(z.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyRobots: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(TeamRobotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeySimple: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(TeamSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeySocialMedia: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyYearsParticipated: t.procedure
    .input(z.object({ team_key: z.string() }))
    .output(z.array(z.int()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
