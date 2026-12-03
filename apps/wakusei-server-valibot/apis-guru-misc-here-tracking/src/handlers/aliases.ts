import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      type: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
      externalId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
      pageToken: v.optional(v.string()),
      count: v.optional(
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
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
        ),
      ),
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
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.array(
              v.object({
                aliases: v.pipe(
                  v.object({}),
                  v.description(
                    'A map of key-value pairs where the key is the type of the alias\nand the value is an array of externalIds.\n',
                  ),
                ),
                trackingId: v.string(),
              }),
            ),
          }),
        ),
      ]),
      v.metadata({
        examples: [
          {
            data: [
              {
                aliases: {
                  cargoId: ['123-456'],
                  engines: [
                    'de7a0e9a-2e86-11e8-b20f-6c400892e894',
                    'dfee3968-2e86-11e8-b4e0-6c400892e894',
                  ],
                },
                trackingId: 'HERE-c47c0d1d-89fd-4961-b341-3eb109f58d19',
              },
              {
                aliases: { engines: ['5219bfc6-9779-4901-922a-e53a7c01037e'] },
                trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              },
            ],
          },
        ],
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
  .output(
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
  )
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
    v.object({
      type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      externalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
    v.pipe(
      v.strictObject({
        appId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description('Virtual device application ID, only present when the device is virtual'),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('Virtual device external ID, only present when the device is virtual'),
          ),
        ),
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
      }),
      v.metadata({ examples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }] }),
    ),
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
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      pageToken: v.optional(v.string()),
      count: v.optional(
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
      type: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50))),
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.pipe(
              v.object({}),
              v.description(
                'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
              ),
            ),
          }),
        ),
      ]),
      v.metadata({
        examples: [
          {
            data: {
              cargoId: ['123-456'],
              engines: [
                'de7a0e9a-2e86-11e8-b20f-6c400892e894',
                'dfee3968-2e86-11e8-b4e0-6c400892e894',
              ],
            },
          },
        ],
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      aliases: v.pipe(
        v.object({}),
        v.description(
          'A map of key-value pairs where the key is the type of the\nalias and the value is an array of `externalId`s.\n',
        ),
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
    v.object({
      type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
      pageToken: v.optional(v.string()),
      count: v.optional(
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
    }),
  )
  .output(
    v.pipe(
      v.intersect([
        v.object({
          count: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 100),
            v.description('The number of items in the response.'),
          ),
          pageToken: v.optional(
            v.pipe(
              v.string(),
              v.description('A token that can be used to retrieve the next page of the response.'),
            ),
          ),
        }),
        v.partial(
          v.object({
            data: v.pipe(
              v.object({}),
              v.description(
                'A map of key-value pairs where the key is the type of the alias\nand the value is an array of `externalId`s.\n',
              ),
            ),
          }),
        ),
      ]),
      v.metadata({ examples: [{ data: { cargoId: ['123-456'] } }] }),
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
    v.object({
      type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      externalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      type: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      externalId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
