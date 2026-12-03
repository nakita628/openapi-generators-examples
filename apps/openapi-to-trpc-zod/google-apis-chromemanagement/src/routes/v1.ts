import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
  GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
  GoogleChromeManagementV1CountChromeVersionsResponseSchema,
  GoogleChromeManagementV1CountInstalledAppsResponseSchema,
  GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
  GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
  GoogleChromeManagementV1TelemetryUserSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CustomerAppsCountChromeAppRequests: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountChromeAppRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsCountChromeBrowsersNeedingAttention: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        orgUnitId: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        maxAueDate: z.string().exactOptional(),
        minAueDate: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsCountChromeDevicesThatNeedAttention: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        orgUnitId: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsCountChromeHardwareFleetDevices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        orgUnitId: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsCountChromeVersions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        filter: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountChromeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsCountInstalledApps: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1CountInstalledAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerReportsFindInstalledAppDevices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customer: z.string(),
        appId: z.string().exactOptional(),
        appType: z
          .enum(['APP_TYPE_UNSPECIFIED', 'EXTENSION', 'APP', 'THEME', 'HOSTED_APP', 'ANDROID_APP'])
          .exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        orgUnitId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1TelemetryUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTelemetryDevices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1ListTelemetryDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTelemetryEvents: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1ListTelemetryEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTelemetryUsers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleChromeManagementV1ListTelemetryUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
