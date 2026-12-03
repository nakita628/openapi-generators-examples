import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const VisualCrossingWebServicesRouter = t.router({
  getVisualCrossingWebServicesRestServicesTimelineLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          startdate: Schema.String,
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          startdate: Schema.String,
          enddate: Schema.String,
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataForecast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendAsDatasource: Schema.optionalKey(Schema.Boolean),
          allowAsynch: Schema.optionalKey(Schema.Boolean),
          shortColumnNames: Schema.optionalKey(Schema.Boolean),
          locations: Schema.optionalKey(Schema.String),
          aggregateHours: Schema.optionalKey(Schema.String),
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVisualCrossingWebServicesRestServicesWeatherdataHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxDistance: Schema.optionalKey(Schema.String),
          shortColumnNames: Schema.optionalKey(Schema.Boolean),
          endDateTime: Schema.optionalKey(Schema.String),
          aggregateHours: Schema.optionalKey(Schema.String),
          collectStationContributions: Schema.optionalKey(Schema.Boolean),
          startDateTime: Schema.optionalKey(Schema.String),
          maxStations: Schema.optionalKey(Schema.String),
          allowAsynch: Schema.optionalKey(Schema.Boolean),
          locations: Schema.optionalKey(Schema.String),
          includeNormals: Schema.optionalKey(Schema.Boolean),
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
