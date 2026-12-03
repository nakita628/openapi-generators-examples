import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const labelsRouter = t.router({
  getLabelsV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceType: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        labels: v.optional(v.object({})),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.object({
            labels: v.optional(
              v.pipe(v.object({}), v.description('An object containing label key-value pairs.')),
            ),
            resourceId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
              ),
            ),
            resourceType: v.optional(
              v.pipe(
                v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
                v.description('The resource type, for example "device", "geofence".'),
              ),
            ),
          }),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeKeys: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        keys: v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The label keys'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeKeysKeyValues: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        key: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        values: v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The label values'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelsV4ResourceTypeResourceId: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        resourceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.object({
        labels: v.optional(
          v.pipe(v.object({}), v.description('An object containing label key-value pairs.')),
        ),
        resourceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
            v.description('The resource type, for example "device", "geofence".'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceId: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        resourceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsV4ResourceTypeResourceIdBatch: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        resourceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        labels: v.pipe(
          v.object({}),
          v.description(
            'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
          ),
        ),
      }),
    )
    .output(
      v.object({
        labels: v.optional(
          v.pipe(v.object({}), v.description('An object containing label key-value pairs.')),
        ),
        resourceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
            v.description('The resource type, for example "device", "geofence".'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceIdKey: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        resourceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        key: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLabelsV4ResourceTypeResourceIdKeyValue: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        resourceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        key: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .output(
      v.object({
        labels: v.optional(
          v.pipe(v.object({}), v.description('An object containing label key-value pairs.')),
        ),
        resourceId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.picklist(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
            v.description('The resource type, for example "device", "geofence".'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelsV4ResourceTypeResourceIdKeyValue: t.procedure
    .input(
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
        resourceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        key: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
