import { os } from '@orpc/server'
import * as v from 'valibot'

export const postMetadataV2DevicesBatch = os
  .route({
    method: 'POST',
    path: '/metadata/v2/devices/batch',
    tags: ['Metadata'],
    summary: 'Gets a batch of metadata of multiple devices or shipments',
    description:
      'Gets a batch of metadata of multiple devices or shipments. The device or shipment IDs are specified in the request body.',
    successDescription: 'Successful\n\nThe metadata was successfully retrieved.\n',
  })
  .input(
    v.object({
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
      v.object({
        data: v.array(
          v.strictObject({
            data: v.pipe(
              v.object({}),
              v.description('Metadata JSON object\n'),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              ),
            ),
          }),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataV2DevicesTrackingId = os
  .route({
    method: 'GET',
    path: '/metadata/v2/devices/{trackingId}',
    tags: ['Metadata'],
    summary: 'Gets metadata of a device or a shipment',
    description:
      'Gets metadata of a device or a shipment identified by the `trackingId` or the `shipmentId`.',
    successDescription: 'Successful\n\nThe metadata was successfully retrieved.\n',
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
  .output(
    v.strictObject({
      data: v.pipe(
        v.object({}),
        v.description('Metadata JSON object\n'),
        v.metadata({ examples: [{ priority: 'high' }] }),
      ),
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetadataV2DevicesTrackingId = os
  .route({
    method: 'PUT',
    path: '/metadata/v2/devices/{trackingId}',
    tags: ['Metadata'],
    summary: 'Creates or updates metadata of a device or a shipment',
    description:
      "Updates the metadata object of the device or a shipment identified by the `trackingId` or the `shipmentId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
    successDescription: 'Successful\n\nThe metadata was successfully updated.\n',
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
  .output(
    v.strictObject({
      data: v.pipe(
        v.object({}),
        v.description('Metadata JSON object\n'),
        v.metadata({ examples: [{ priority: 'high' }] }),
      ),
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataV2DevicesTrackingId = os
  .route({
    method: 'DELETE',
    path: '/metadata/v2/devices/{trackingId}',
    tags: ['Metadata'],
    summary: 'Deletes all metadata of a device or a shipment',
    description:
      'Deletes all the metadata of the device or a shipment identified by the `trackingId` or the `shipmentId`.\n',
    successStatus: 204,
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataV2GeofencesBatch = os
  .route({
    method: 'POST',
    path: '/metadata/v2/geofences/batch',
    tags: ['Metadata'],
    summary: 'Gets a batch of metadata of multiple geofences',
    description:
      'Gets a batch of metadata of multiple geofences. The geofences IDs are specified in the request body.',
    successDescription: 'Successful\n\nThe metadata was successfully retrieved.\n',
  })
  .input(
    v.object({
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
      v.object({
        data: v.array(
          v.strictObject({
            data: v.pipe(
              v.object({}),
              v.description('Metadata JSON object\n'),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Geofence ID'),
            ),
          }),
        ),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataV2GeofencesGeofenceId = os
  .route({
    method: 'GET',
    path: '/metadata/v2/geofences/{geofenceId}',
    tags: ['Metadata'],
    summary: 'Gets metadata of a geofence',
    description: 'Gets metadata of the geofence identified by the `geofenceId`.',
    successDescription: 'Successful\n\nThe metadata was successfully retrieved.\n',
  })
  .input(
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.pipe(
        v.object({}),
        v.description('Metadata JSON object\n'),
        v.metadata({ examples: [{ priority: 'high' }] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Geofence ID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetadataV2GeofencesGeofenceId = os
  .route({
    method: 'PUT',
    path: '/metadata/v2/geofences/{geofenceId}',
    tags: ['Metadata'],
    summary: 'Creates or updates metadata of a geofence',
    description:
      "Updates the metadata object of the geofence identified by the `geofenceId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
    successDescription: 'Successful\n\nThe metadata was successfully updated.\n',
  })
  .input(
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.pipe(
        v.object({}),
        v.description('Metadata JSON object\n'),
        v.metadata({ examples: [{ priority: 'high' }] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Geofence ID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataV2GeofencesGeofenceId = os
  .route({
    method: 'DELETE',
    path: '/metadata/v2/geofences/{geofenceId}',
    tags: ['Metadata'],
    summary: 'Deletes all metadata of a geofence',
    description: 'Deletes all the metadata of the geofence identified by the `geofenceId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataV2Health = os
  .route({
    method: 'GET',
    path: '/metadata/v2/health',
    tags: ['Metadata'],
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

export const postMetadataV2SensorRulesBatch = os
  .route({
    method: 'POST',
    path: '/metadata/v2/sensorRules/batch',
    tags: ['Metadata'],
    summary: 'Gets a batch of metadata for multiple sensor rules',
    description:
      'Gets a batch of metadata of multiple sensor rules. The sensor rules IDs are specified in the request body.',
    successDescription: 'Successful\n\nThe metadata was successfully retrieved.\n',
  })
  .input(
    v.object({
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
        v.object({
          data: v.array(
            v.strictObject({
              data: v.pipe(
                v.object({}),
                v.description('Metadata JSON object\n'),
                v.metadata({ examples: [{ priority: 'high' }] }),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Sensor rule ID'),
              ),
            }),
          ),
        }),
      ]),
      v.metadata({
        examples: [
          {
            count: 2,
            data: [
              {
                data: { blob: 'SEVSRSBUcmFja2luZw==' },
                id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3',
              },
              { data: { externalId: 'EXT-1234' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
            ],
            pageToken: '018ffffea253d64ba',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataV2SensorRulesSensorRuleId = os
  .route({
    method: 'GET',
    path: '/metadata/v2/sensorRules/{sensorRuleId}',
    tags: ['Metadata'],
    summary: 'Gets metadata of a sensor rule',
    description: 'Gets metadata of the sensor rule identified by the `sensorRuleId`.',
    successDescription: 'Successful\n\nThe metadata was successfully retrieved.\n',
  })
  .input(
    v.object({
      sensorRuleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.pipe(
        v.object({}),
        v.description('Metadata JSON object\n'),
        v.metadata({ examples: [{ priority: 'high' }] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Sensor rule ID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetadataV2SensorRulesSensorRuleId = os
  .route({
    method: 'PUT',
    path: '/metadata/v2/sensorRules/{sensorRuleId}',
    tags: ['Metadata'],
    summary: 'Creates or updates metadata of a sensor rule',
    description:
      "Updates the metadata object of the sensor rule identified by the `sensorRuleId`. \nThe metadata specified in the request body is merged with the existing metadata object \n(or gets created if no metadata object exists); \nnew keys are added, and the values of the existing keys are updated with the new data.\nAdding 'null' value for a key deletes it from the metadata object.\nSuccessful response body contains the updated metadata object.\n",
    successDescription: 'Successful\n\nThe metadata was successfully updated.\n',
  })
  .input(
    v.object({
      sensorRuleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
    }),
  )
  .output(
    v.strictObject({
      data: v.pipe(
        v.object({}),
        v.description('Metadata JSON object\n'),
        v.metadata({ examples: [{ priority: 'high' }] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Sensor rule ID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataV2SensorRulesSensorRuleId = os
  .route({
    method: 'DELETE',
    path: '/metadata/v2/sensorRules/{sensorRuleId}',
    tags: ['Metadata'],
    summary: 'Deletes all metadata of a sensor rule',
    description: 'Delete all the metadata of the sensor rule identified by the `sensorRuleId`.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)',
  })
  .input(
    v.object({
      sensorRuleId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Must be a valid UUIDv4.\n'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataV2Version = os
  .route({
    method: 'GET',
    path: '/metadata/v2/version',
    tags: ['Metadata'],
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
