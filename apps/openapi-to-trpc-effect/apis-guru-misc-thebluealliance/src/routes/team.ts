import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyAwards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AwardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyAwardsYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AwardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyDistricts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DistrictListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyAwards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AwardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatchesKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Match Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyMatchesSimple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventEventKeyStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamEventStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsSimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearSimple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyEventsYearStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, TeamEventStatusSchema).annotate({
          description:
            'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYearKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Match Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMatchesYearSimple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaTagMediaTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, media_tag: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaTagMediaTagYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_key: Schema.String,
          media_tag: Schema.String,
          year: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyMediaYear: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_key: Schema.String, year: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyRobots: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamRobotSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeySimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeySocialMedia: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(MediaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamTeamKeyYearsParticipated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
