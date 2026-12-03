import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        active: z.boolean().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])).exactOptional(),
        message_type: z.array(z.enum(['alert', 'update', 'cancel'])).exactOptional(),
        event: z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)).exactOptional(),
        code: z.array(z.string().regex(/^\w{3}$/)).exactOptional(),
        area: z.array(AreaCodeSchema).exactOptional(),
        point: PointStringSchema.exactOptional(),
        region: z.array(MarineRegionCodeSchema).exactOptional(),
        region_type: z.enum(['land', 'marine']).exactOptional(),
        zone: z.array(NWSZoneIDSchema).exactOptional(),
        urgency: z.array(AlertUrgencySchema).exactOptional(),
        severity: z.array(AlertSeveritySchema).exactOptional(),
        certainty: z.array(AlertCertaintySchema).exactOptional(),
        limit: z.int().min(1).max(500).default(500).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(AlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActive: t.procedure
    .input(
      z.object({
        status: z.array(z.enum(['actual', 'exercise', 'system', 'test', 'draft'])).exactOptional(),
        message_type: z.array(z.enum(['alert', 'update', 'cancel'])).exactOptional(),
        event: z.array(z.string().regex(/^[A-Za-z0-9 ]+$/)).exactOptional(),
        code: z.array(z.string().regex(/^\w{3}$/)).exactOptional(),
        area: z.array(AreaCodeSchema).exactOptional(),
        point: PointStringSchema.exactOptional(),
        region: z.array(MarineRegionCodeSchema).exactOptional(),
        region_type: z.enum(['land', 'marine']).exactOptional(),
        zone: z.array(NWSZoneIDSchema).exactOptional(),
        urgency: z.array(AlertUrgencySchema).exactOptional(),
        severity: z.array(AlertSeveritySchema).exactOptional(),
        certainty: z.array(AlertCertaintySchema).exactOptional(),
      }),
    )
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveCount: t.procedure
    .output(
      z.object({
        total: z
          .int()
          .min(0)
          .meta({ description: 'The total number of active alerts' })
          .exactOptional(),
        land: z
          .int()
          .min(0)
          .meta({ description: 'The total number of active alerts affecting land zones' })
          .exactOptional(),
        marine: z
          .int()
          .min(0)
          .meta({ description: 'The total number of active alerts affecting marine zones' })
          .exactOptional(),
        regions: z
          .record(z.string(), z.int().min(1))
          .meta({ description: 'Active alerts by marine region' })
          .exactOptional(),
        areas: z
          .record(z.string(), z.int().min(1))
          .meta({ description: 'Active alerts by area (state/territory)' })
          .exactOptional(),
        zones: z
          .record(z.string(), z.int().min(1))
          .meta({ description: 'Active alerts by NWS public zone or county code' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveZoneZoneId: t.procedure
    .input(z.object({ zoneId: NWSZoneIDSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveAreaArea: t.procedure
    .input(z.object({ area: AreaCodeSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsActiveRegionRegion: t.procedure
    .input(z.object({ region: MarineRegionCodeSchema }))
    .output(ActiveAlertCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsTypes: t.procedure
    .output(
      z.object({
        eventTypes: z
          .array(z.string())
          .meta({ description: 'A list of recognized event types' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsId: t.procedure
    .input(z.object({ id: AlertIdSchema }))
    .output(AlertGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
