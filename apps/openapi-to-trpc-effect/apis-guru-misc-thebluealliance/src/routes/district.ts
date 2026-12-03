import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyEventsSimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyRankings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DistrictRankingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Team Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictDistrictKeyTeamsSimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
