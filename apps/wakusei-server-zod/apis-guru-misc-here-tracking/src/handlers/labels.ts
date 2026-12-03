import { os } from '@orpc/server'
import * as z from 'zod'

export const getLabelsV4Health = os
  .route({
    method: 'GET',
    path: '/labels/v4/health',
    tags: ['Labels'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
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
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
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
      labels: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({ keys: z.array(z.string().min(1).max(50).meta({ description: 'The label keys' })) }),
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
    z.object({
      resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
      resourceId: z.string().min(1).max(50),
      appId: z.string().min(8).exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
      resourceId: z.string().min(1).max(50),
      appId: z.string().min(8).exactOptional(),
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
    z.object({
      resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
      resourceId: z.string().min(1).max(50),
      key: z.string().min(1).max(50),
      appId: z.string().min(8).exactOptional(),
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
    z.object({
      resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
      resourceId: z.string().min(1).max(50),
      key: z.string().min(1).max(50),
      value: z.string().min(1).max(50),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
