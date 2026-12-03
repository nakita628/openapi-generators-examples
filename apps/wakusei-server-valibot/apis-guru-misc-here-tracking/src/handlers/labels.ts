import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLabelsV4Health = os
  .route({
    method: 'GET',
    path: '/labels/v4/health',
    tags: ['Labels'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsV4Version = os
  .route({
    method: 'GET',
    path: '/labels/v4/version',
    tags: ['Labels'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsV4ResourceType = os
  .route({
    method: 'GET',
    path: '/labels/v4/{resourceType}',
    tags: ['Labels'],
    summary: 'Gets all labels of a resource type',
    description:
      'Gets all labels of the resource type `resourceType` within a project.\n\nThe `fields` parameter specifies which fields should be added to the response body \n(for example, `resourceId`).\n\nThe `labels` query parameter is specified as a label filter, and only the matching\nresults will be returned:\n\n"?labels[priority]=high&labels[group]=group1&fields=resourceId,labels"\n"?labels[group]=*"\n',
    successDescription:
      'Response body contains an array of label objects, `count` indicates the number of returned labels,\nand `pageToken` is the next page token if available.\n\nIf no label is found, an object with empty data array is returned.\n',
  })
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
      labels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      pageToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsV4ResourceTypeKeys = os
  .route({
    method: 'GET',
    path: '/labels/v4/{resourceType}/keys',
    tags: ['Labels'],
    summary: 'Gets all label keys of a resource type',
    description: 'Gets all label keys of the resource type `resourceType`.\n',
    successDescription: 'Successful\n\nThe label keys were successfully retrieved.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsV4ResourceTypeKeysKeyValues = os
  .route({
    method: 'GET',
    path: '/labels/v4/{resourceType}/keys/{key}/values',
    tags: ['Labels'],
    summary: 'Gets all values of a label',
    description: 'Gets all values of the label `key` for the resource type `resourceType`.\n',
    successDescription:
      'Successful\n\nThe label values for a specific label key and resource type were successfully retrieved.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsV4ResourceTypeResourceId = os
  .route({
    method: 'GET',
    path: '/labels/v4/{resourceType}/{resourceId}',
    tags: ['Labels'],
    summary: 'Gets all labels of a resource',
    description: 'Gets all labels of the resource `resourceId`.\n',
    successDescription:
      'Successful\n\nThe labels of a specific resource were successfully retrieved.\n',
  })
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
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsV4ResourceTypeResourceId = os
  .route({
    method: 'DELETE',
    path: '/labels/v4/{resourceType}/{resourceId}',
    tags: ['Labels'],
    summary: 'Deletes all labels of a resource',
    description: 'Deletes all labels of the resource `resourceId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsV4ResourceTypeResourceIdBatch = os
  .route({
    method: 'PUT',
    path: '/labels/v4/{resourceType}/{resourceId}/batch',
    tags: ['Labels'],
    summary: 'Creates a set of labels for a resource',
    description: 'Creates a set of labels for the resource `resourceId`.\n',
    successStatus: 201,
    successDescription: 'Successful\n\nThe labels were successfully created.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsV4ResourceTypeResourceIdKey = os
  .route({
    method: 'DELETE',
    path: '/labels/v4/{resourceType}/{resourceId}/{key}',
    tags: ['Labels'],
    summary: 'Deletes all labels of a resource by a label key',
    description: 'Deletes all the labels that have the key `key` of the resource `resourceId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsV4ResourceTypeResourceIdKeyValue = os
  .route({
    method: 'PUT',
    path: '/labels/v4/{resourceType}/{resourceId}/{key}/{value}',
    tags: ['Labels'],
    summary: 'Creates a label for a resource',
    description: 'Creates a label for the resource `resourceId`.\n',
    successStatus: 201,
    successDescription: 'Successful\n\nThe label was successfully created.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsV4ResourceTypeResourceIdKeyValue = os
  .route({
    method: 'DELETE',
    path: '/labels/v4/{resourceType}/{resourceId}/{key}/{value}',
    tags: ['Labels'],
    summary: 'Deletes a label of a resource',
    description: 'Deletes the label `key`-`value` of the resource `resourceId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
