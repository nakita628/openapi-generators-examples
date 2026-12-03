import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAlliances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EliminationAllianceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyAwards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AwardSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyDistrictPoints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventDistrictPointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyInsights: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventInsightsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Match Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesSimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(MatchSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyMatchesTimeseries: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Array(Schema.String.annotate({ description: 'Match Key' }))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyOprs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventOPRsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyPredictions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventPredictionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyRankings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventRankingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeySimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Team Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsSimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventKeyTeamsStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })))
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
})
