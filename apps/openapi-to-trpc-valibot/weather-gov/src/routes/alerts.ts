import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        active: v.optional(v.boolean()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft']))),
        message_type: v.optional(v.array(v.picklist(['alert', 'update', 'cancel']))),
        event: v.optional(v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/)))),
        code: v.optional(v.array(v.pipe(v.string(), v.regex(/^\w{3}$/)))),
        area: v.optional(v.array(AreaCodeSchema)),
        point: v.optional(PointStringSchema),
        region: v.optional(v.array(MarineRegionCodeSchema)),
        region_type: v.optional(v.picklist(['land', 'marine'])),
        zone: v.optional(v.array(NWSZoneIDSchema)),
        urgency: v.optional(v.array(AlertUrgencySchema)),
        severity: v.optional(v.array(AlertSeveritySchema)),
        certainty: v.optional(v.array(AlertCertaintySchema)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 500),
        cursor: v.optional(v.string()),
      }),
    )
    .output(AlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActive: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.array(v.picklist(['actual', 'exercise', 'system', 'test', 'draft'])),
          message_type: v.array(v.picklist(['alert', 'update', 'cancel'])),
          event: v.array(v.pipe(v.string(), v.regex(/^[A-Za-z0-9 ]+$/))),
          code: v.array(v.pipe(v.string(), v.regex(/^\w{3}$/))),
          area: v.array(AreaCodeSchema),
          point: PointStringSchema,
          region: v.array(MarineRegionCodeSchema),
          region_type: v.picklist(['land', 'marine']),
          zone: v.array(NWSZoneIDSchema),
          urgency: v.array(AlertUrgencySchema),
          severity: v.array(AlertSeveritySchema),
          certainty: v.array(AlertCertaintySchema),
        }),
      ),
    )
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveCount: t.procedure
    .output(
      v.partial(
        v.object({
          total: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The total number of active alerts'),
          ),
          land: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The total number of active alerts affecting land zones'),
          ),
          marine: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The total number of active alerts affecting marine zones'),
          ),
          regions: v.pipe(
            v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Active alerts by marine region'),
          ),
          areas: v.pipe(
            v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Active alerts by area (state/territory)'),
          ),
          zones: v.pipe(
            v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description('Active alerts by NWS public zone or county code'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveZoneZoneId: t.procedure
    .input(v.object({ zoneId: NWSZoneIDSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveAreaArea: t.procedure
    .input(v.object({ area: AreaCodeSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveRegionRegion: t.procedure
    .input(v.object({ region: MarineRegionCodeSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsTypes: t.procedure
    .output(
      v.partial(
        v.object({
          eventTypes: v.pipe(
            v.array(v.string()),
            v.description('A list of recognized event types'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsId: t.procedure
    .input(v.object({ id: AlertIdSchema }))
    .output(AlertGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
