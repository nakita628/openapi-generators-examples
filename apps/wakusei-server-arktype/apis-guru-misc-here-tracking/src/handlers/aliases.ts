import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAliasesV2 = os
  .route({
    method: 'GET',
    path: '/aliases/v2',
    tags: ['Aliases'],
    summary: 'Gets all aliases',
    description:
      "Gets all aliases of a project.\n\nIf `type` query parameter is provided, the response will contain\nonly aliases of the given type.\n\nIf `externalId` query parameter is specified, the\nresponse will contain only aliases that match the given\nexternal ID. The following wildcards can be used:\n'*' matches any number of any characters,\n'?' matches a single character.\n\nIf `after` query parameter is provided, the successful response will only\ncontain aliases that were created after the specified timestamp.\nParameters `after` and `pageToken` are mutually exclusive and cannot be provided at the same time.\n\nThe returned results are sorted in ascending order by the alias creation time.\n",
    successDescription: 'Successful\n\nThe aliases were successfully retrieved\n',
  })
  .input(
    type({
      'type?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'externalId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'pageToken?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0'),
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The number of items in the response.',
        ),
        'pageToken?': type('string').describe(
          'A token that can be used to retrieve the next page of the response.',
        ),
      }),
    ).and(
      type({
        'data?': type(
          type({
            aliases: type({}).describe(
              'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
            ),
            trackingId: 'string',
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasesV2Health = os
  .route({
    method: 'GET',
    path: '/aliases/v2/health',
    tags: ['Aliases'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasesV2TrackingId = os
  .route({
    method: 'GET',
    path: '/aliases/v2/trackingId',
    tags: ['Aliases'],
    summary: 'Gets the tracking ID associated with an alias',
    description: 'Gets the `trackingId` associated with an alias.\n',
    successDescription: 'Successful\n\nThe `trackingId` was successfully retrieved.\n',
  })
  .input(
    type({
      type: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      externalId: type('string')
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
      'appId?': type('string')
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
        .describe('Virtual device application ID, only present when the device is virtual'),
      'externalId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Virtual device external ID, only present when the device is virtual'),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasesV2Version = os
  .route({
    method: 'GET',
    path: '/aliases/v2/version',
    tags: ['Aliases'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasesV2TrackingId = os
  .route({
    method: 'GET',
    path: '/aliases/v2/{trackingId}',
    tags: ['Aliases'],
    summary: 'Gets all aliases of a device',
    description:
      'Gets all aliases of a device identified by the `trackingId`.\n\nIf the request is supplied with a `type` query parameter, the response will contain\nonly aliases of the given type.\n',
    successDescription: 'Successful\n\nThe aliases were successfully retrieved.\n',
  })
  .input(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'pageToken?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'type?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The number of items in the response.',
        ),
        'pageToken?': type('string').describe(
          'A token that can be used to retrieve the next page of the response.',
        ),
      }),
    ).and(
      type({
        'data?': type({}).describe(
          'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAliasesV2TrackingId = os
  .route({
    method: 'DELETE',
    path: '/aliases/v2/{trackingId}',
    tags: ['Aliases'],
    summary: 'Deletes all aliases of a device',
    description:
      'Deletes all aliases of a device identified by the `trackingId`.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nAll aliases were successfully deleted.\n',
  })
  .input(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAliasesV2TrackingIdBatch = os
  .route({
    method: 'PUT',
    path: '/aliases/v2/{trackingId}/batch',
    tags: ['Aliases'],
    summary: 'Creates multiple aliases for a device',
    description:
      'Creates a set of aliases for a device identified by the `trackingId`. \nAn alias must be unique within a project.\n',
    successStatus: 201,
    successDescription: 'Successful (no content)',
  })
  .input(
    type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      aliases: type({}).describe(
        'A map of key-value pairs where the key is the type of the\nalias and the value is an array of `externalId`s.\n',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasesV2TrackingIdType = os
  .route({
    method: 'GET',
    path: '/aliases/v2/{trackingId}/{type}',
    tags: ['Aliases'],
    summary: 'Gets all aliases of a specified type for a device',
    description:
      'Gets all aliases of a specified type for a device identified by the `trackingId`.',
    successDescription: 'Successful\n\nThe aliases were successfully retrieved.\n',
  })
  .input(
    type({
      type: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
      'pageToken?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type(
      type({
        'count?': type('number.integer >= 0 & number.integer <= 100').describe(
          'The number of items in the response.',
        ),
        'pageToken?': type('string').describe(
          'A token that can be used to retrieve the next page of the response.',
        ),
      }),
    ).and(
      type({
        'data?': type({}).describe(
          'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAliasesV2TrackingIdType = os
  .route({
    method: 'DELETE',
    path: '/aliases/v2/{trackingId}/{type}',
    tags: ['Aliases'],
    summary: 'Deletes all aliases of a specified type for a device',
    description:
      'Deletes all aliases of a specified type for a device identified by the `trackingId`.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nAll aliases were successfully deleted.\n',
  })
  .input(
    type({
      type: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAliasesV2TrackingIdTypeExternalId = os
  .route({
    method: 'PUT',
    path: '/aliases/v2/{trackingId}/{type}/{externalId}',
    tags: ['Aliases'],
    summary: 'Creates an alias',
    description:
      'Creates an alias for the `trackingId`. An alias must be unique within a project.\n',
    successStatus: 201,
    successDescription: 'Successful (no content)',
  })
  .input(
    type({
      type: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      externalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAliasesV2TrackingIdTypeExternalId = os
  .route({
    method: 'DELETE',
    path: '/aliases/v2/{trackingId}/{type}/{externalId}',
    tags: ['Aliases'],
    summary: 'Deletes an alias',
    description: 'Deletes the specified alias.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    type({
      type: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      externalId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
