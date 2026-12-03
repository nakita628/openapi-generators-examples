import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLabelsV4Health = os
  .route({
    method: 'GET',
    path: '/labels/v4/health',
    tags: ['Labels'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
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
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'labels?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          'labels?': type({}).describe('An object containing label key-value pairs.'),
          resourceId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
            ),
          'resourceType?': type(
            "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
          ).describe('The resource type, for example "device", "geofence".'),
        }),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      '+': 'reject',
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(
    type({
      keys: type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The label keys'),
      ).array(),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      key: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(
    type({
      values: type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The label values'),
      ).array(),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(
    type({
      'labels?': type({}).describe('An object containing label key-value pairs.'),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n'),
      'resourceType?': type(
        "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
      ).describe('The resource type, for example "device", "geofence".'),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      labels: type({}).describe(
        'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
      ),
    }),
  )
  .output(
    type({
      'labels?': type({}).describe('An object containing label key-value pairs.'),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n'),
      'resourceType?': type(
        "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
      ).describe('The resource type, for example "device", "geofence".'),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      key: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      key: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .output(
    type({
      'labels?': type({}).describe('An object containing label key-value pairs.'),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n'),
      'resourceType?': type(
        "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
      ).describe('The resource type, for example "device", "geofence".'),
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
    type({
      resourceType: type("'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'"),
      resourceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      key: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      value: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
