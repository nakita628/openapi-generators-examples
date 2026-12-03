import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabelsV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceType: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        labels: z.object({}).exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z.object({
            labels: z
              .object({})
              .meta({ description: 'An object containing label key-value pairs.' })
              .exactOptional(),
            resourceId: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
              }),
            resourceType: z
              .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
              .meta({ description: 'The resource type, for example "device", "geofence".' })
              .exactOptional(),
          }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeKeys: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        keys: z.array(z.string().min(1).max(50).meta({ description: 'The label keys' })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeKeysKeyValues: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        key: z.string().min(1).max(50),
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        values: z.array(z.string().min(1).max(50).meta({ description: 'The label values' })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeResourceId: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        appId: z.string().min(8).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        labels: z
          .object({})
          .meta({ description: 'An object containing label key-value pairs.' })
          .exactOptional(),
        resourceId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          }),
        resourceType: z
          .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
          .meta({ description: 'The resource type, for example "device", "geofence".' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceId: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsV4ResourceTypeResourceIdBatch: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        appId: z.string().min(8).exactOptional(),
        labels: z
          .object({})
          .meta({
            description:
              'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
          }),
      }),
    )
    .output(
      z.object({
        labels: z
          .object({})
          .meta({ description: 'An object containing label key-value pairs.' })
          .exactOptional(),
        resourceId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          }),
        resourceType: z
          .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
          .meta({ description: 'The resource type, for example "device", "geofence".' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceIdKey: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        key: z.string().min(1).max(50),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsV4ResourceTypeResourceIdKeyValue: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        key: z.string().min(1).max(50),
        value: z.string().min(1).max(50),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .output(
      z.object({
        labels: z
          .object({})
          .meta({ description: 'An object containing label key-value pairs.' })
          .exactOptional(),
        resourceId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          }),
        resourceType: z
          .enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'])
          .meta({ description: 'The resource type, for example "device", "geofence".' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceIdKeyValue: t.procedure
    .input(
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        key: z.string().min(1).max(50),
        value: z.string().min(1).max(50),
        appId: z.string().min(8).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
