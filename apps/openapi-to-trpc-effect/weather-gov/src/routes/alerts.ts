import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActiveAlertCollectionGeoJsonSchema,
  AlertCertaintySchema,
  AlertCollectionGeoJsonSchema,
  AlertGeoJsonSchema,
  AlertIdSchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  MarineRegionCodeSchema,
  NWSZoneIDSchema,
  PointStringSchema,
} from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
          message_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['alert', 'update', 'cancel'])),
          ),
          event: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/))),
          ),
          code: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
          area: Schema.optionalKey(Schema.Array(AreaCodeSchema)),
          point: Schema.optionalKey(PointStringSchema),
          region: Schema.optionalKey(Schema.Array(MarineRegionCodeSchema)),
          region_type: Schema.optionalKey(Schema.Literals(['land', 'marine'])),
          zone: Schema.optionalKey(Schema.Array(NWSZoneIDSchema)),
          urgency: Schema.optionalKey(Schema.Array(AlertUrgencySchema)),
          severity: Schema.optionalKey(Schema.Array(AlertSeveritySchema)),
          certainty: Schema.optionalKey(Schema.Array(AlertCertaintySchema)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(500))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['actual', 'exercise', 'system', 'test', 'draft'])),
          ),
          message_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['alert', 'update', 'cancel'])),
          ),
          event: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9 ]+$/))),
          ),
          code: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isPattern(/^\w{3}$/)))),
          area: Schema.optionalKey(Schema.Array(AreaCodeSchema)),
          point: Schema.optionalKey(PointStringSchema),
          region: Schema.optionalKey(Schema.Array(MarineRegionCodeSchema)),
          region_type: Schema.optionalKey(Schema.Literals(['land', 'marine'])),
          zone: Schema.optionalKey(Schema.Array(NWSZoneIDSchema)),
          urgency: Schema.optionalKey(Schema.Array(AlertUrgencySchema)),
          severity: Schema.optionalKey(Schema.Array(AlertSeveritySchema)),
          certainty: Schema.optionalKey(Schema.Array(AlertCertaintySchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActiveAlertCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The total number of active alerts',
            }),
          ),
          land: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The total number of active alerts affecting land zones',
            }),
          ),
          marine: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The total number of active alerts affecting marine zones',
            }),
          ),
          regions: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Active alerts by marine region' }),
          ),
          areas: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Active alerts by area (state/territory)' }),
          ),
          zones: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({ description: 'Active alerts by NWS public zone or county code' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveZoneZoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zoneId: NWSZoneIDSchema })))
    .output(Schema.toStandardSchemaV1(ActiveAlertCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveAreaArea: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ area: AreaCodeSchema })))
    .output(Schema.toStandardSchemaV1(ActiveAlertCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveRegionRegion: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ region: MarineRegionCodeSchema })))
    .output(Schema.toStandardSchemaV1(ActiveAlertCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of recognized event types',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: AlertIdSchema })))
    .output(Schema.toStandardSchemaV1(AlertGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
