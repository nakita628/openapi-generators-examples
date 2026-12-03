import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ team_key: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyAwards: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyAwardsYear: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyDistricts: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(DistrictListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyAwards: t.procedure
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.array(AwardSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatches: t.procedure
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatchesKeys: t.procedure
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatchesSimple: t.procedure
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(v.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyStatus: t.procedure
    .input(v.object({ team_key: v.string(), event_key: v.string() }))
    .output(TeamEventStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEvents: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsKeys: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsSimple: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYear: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearKeys: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearSimple: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearStatuses: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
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
  getTeamTeamKeyMatchesYear: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYearKeys: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(v.string()), v.description('Array of Match Keys')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYearSimple: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MatchSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaTagMediaTag: t.procedure
    .input(v.object({ team_key: v.string(), media_tag: v.string() }))
    .output(v.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaTagMediaTagYear: t.procedure
    .input(
      v.object({
        team_key: v.string(),
        media_tag: v.string(),
        year: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaYear: t.procedure
    .input(v.object({ team_key: v.string(), year: v.pipe(v.number(), v.integer()) }))
    .output(v.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyRobots: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(TeamRobotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeySimple: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(TeamSimpleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeySocialMedia: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(MediaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyYearsParticipated: t.procedure
    .input(v.object({ team_key: v.string() }))
    .output(v.array(v.pipe(v.number(), v.integer())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
