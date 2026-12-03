import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(WebhookAlarmsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleAssetRaw: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookAssetRawSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleAudit: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookAuditsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleClientJoin: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookClientJoinSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleClientSessions: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookClientSessionsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDeviceEvents: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookDeviceEventsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDeviceUpdowns: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookDeviceUpdownsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleDiscoveredRawRssi: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookDiscoveredRawRssiSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleLocation: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookLocationSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleOccupancyAlerts: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookOccupancyAlertsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExamplePing: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookPingSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleSdkclientScanData: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSdkclientScanDataSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookExampleZone: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookZoneSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
