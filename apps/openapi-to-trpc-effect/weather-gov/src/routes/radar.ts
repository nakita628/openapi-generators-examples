import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ISO8601DurationSchema, ISO8601IntervalSchema } from '../components'

const t = initTRPC.create()

export const radarRouter = t.router({
  getRadarServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ reportingHost: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarServersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, reportingHost: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarSpgds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ published: Schema.optionalKey(ISO8601IntervalSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationType: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-]+$/))),
          ),
          reportingHost: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationId: Schema.String,
          reportingHost: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarStationsStationIdAlarms: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarQueuesHost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          host: Schema.Literals(['rds', 'tds']),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50000),
            ),
          ),
          arrived: Schema.optionalKey(ISO8601IntervalSchema),
          created: Schema.optionalKey(ISO8601IntervalSchema),
          published: Schema.optionalKey(ISO8601IntervalSchema),
          station: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          feed: Schema.optionalKey(Schema.String),
          resolution: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadarProfilersStationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationId: Schema.String,
          time: Schema.optionalKey(ISO8601IntervalSchema),
          interval: Schema.optionalKey(ISO8601DurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
