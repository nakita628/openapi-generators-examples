import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  WebhookAlarmsSchema,
  WebhookAssetRawSchema,
  WebhookAuditsSchema,
  WebhookClientJoinSchema,
  WebhookClientSessionsSchema,
  WebhookDeviceEventsSchema,
  WebhookDeviceUpdownsSchema,
  WebhookDiscoveredRawRssiSchema,
  WebhookLocationSchema,
  WebhookOccupancyAlertsSchema,
  WebhookPingSchema,
  WebhookSdkclientScanDataSchema,
  WebhookZoneSchema,
} from '../components'

const t = initTRPC.create()

export const webhookExampleRouter = t.router({
  postWebhookExampleAlarm: t.procedure
    .input(WebhookAlarmsSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleAssetRaw: t.procedure
    .input(WebhookAssetRawSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleAudit: t.procedure
    .input(WebhookAuditsSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleClientJoin: t.procedure
    .input(WebhookClientJoinSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleClientSessions: t.procedure
    .input(WebhookClientSessionsSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDeviceEvents: t.procedure
    .input(WebhookDeviceEventsSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDeviceUpdowns: t.procedure
    .input(WebhookDeviceUpdownsSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDiscoveredRawRssi: t.procedure
    .input(WebhookDiscoveredRawRssiSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleLocation: t.procedure
    .input(WebhookLocationSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleOccupancyAlerts: t.procedure
    .input(WebhookOccupancyAlertsSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExamplePing: t.procedure
    .input(WebhookPingSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleSdkclientScanData: t.procedure
    .input(WebhookSdkclientScanDataSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleZone: t.procedure
    .input(WebhookZoneSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
