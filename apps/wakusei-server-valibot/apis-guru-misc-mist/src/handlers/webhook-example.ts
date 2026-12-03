import { os } from '@orpc/server'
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

export const postWebhookExampleAlarm = os
  .route({
    method: 'POST',
    path: '/webhook_example/_alarm_',
    tags: ['Webhook Samples'],
    summary: 'alarms',
    description:
      'Webhook sample for `alarm` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages',
  })
  .input(WebhookAlarmsSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleAssetRaw = os
  .route({
    method: 'POST',
    path: '/webhook_example/_asset_raw_',
    tags: ['Webhook Samples'],
    summary: 'assetRaw',
    description:
      'Webhook sample for `asset_raw` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookAssetRawSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleAudit = os
  .route({
    method: 'POST',
    path: '/webhook_example/_audit_',
    tags: ['Webhook Samples'],
    summary: 'audits',
    description:
      'Webhook sample for `audit` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookAuditsSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleClientJoin = os
  .route({
    method: 'POST',
    path: '/webhook_example/_client_join_',
    tags: ['Webhook Samples'],
    summary: 'clientJoin',
    description:
      'Webhook sample for `client_join` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookClientJoinSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleClientSessions = os
  .route({
    method: 'POST',
    path: '/webhook_example/_client_sessions_',
    tags: ['Webhook Samples'],
    summary: 'clientSessions',
    description:
      'Webhook sample for `client_sessions` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookClientSessionsSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleDeviceEvents = os
  .route({
    method: 'POST',
    path: '/webhook_example/_device_events_',
    tags: ['Webhook Samples'],
    summary: 'deviceEvents',
    description:
      'Webhook sample for `device_events` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookDeviceEventsSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleDeviceUpdowns = os
  .route({
    method: 'POST',
    path: '/webhook_example/_device_updowns_',
    tags: ['Webhook Samples'],
    summary: 'deviceUpDown',
    description:
      'Webhook sample for `device_updowns` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookDeviceUpdownsSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleDiscoveredRawRssi = os
  .route({
    method: 'POST',
    path: '/webhook_example/_discovered_raw_rssi_',
    tags: ['Webhook Samples'],
    summary: 'discovered-raw-rssi',
    description:
      'Webhook sample for `discovered-raw-rssi` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookDiscoveredRawRssiSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleLocation = os
  .route({
    method: 'POST',
    path: '/webhook_example/_location_',
    tags: ['Webhook Samples'],
    summary: 'location',
    description:
      'Webhook sample for `location` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookLocationSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleOccupancyAlerts = os
  .route({
    method: 'POST',
    path: '/webhook_example/_occupancy_alerts_',
    tags: ['Webhook Samples'],
    summary: 'occupancyAlerts',
    description:
      'Webhook sample for `occupancy_alerts` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookOccupancyAlertsSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExamplePing = os
  .route({
    method: 'POST',
    path: '/webhook_example/_ping_',
    tags: ['Webhook Samples'],
    summary: 'ping',
    description:
      'Webhook sample for `ping` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookPingSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleSdkclientScanData = os
  .route({
    method: 'POST',
    path: '/webhook_example/_sdkclient_scan_data',
    tags: ['Webhook Samples'],
    summary: 'sdkclientScanData',
    description:
      'Webhook sample for `sdkclient_scan_data` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookSdkclientScanDataSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookExampleZone = os
  .route({
    method: 'POST',
    path: '/webhook_example/_zone_',
    tags: ['Webhook Samples'],
    summary: 'zone',
    description:
      'Webhook sample for `zone` topic\n\n**Note**: The server host will be your own server FQDN where the Mist Cloud is sending the webhook messages\n',
  })
  .input(WebhookZoneSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
