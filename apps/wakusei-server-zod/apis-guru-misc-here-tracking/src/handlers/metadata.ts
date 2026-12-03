import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      pageToken: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        count: z
          .int()
          .min(0)
          .max(100)
          .default(100)
          .meta({ description: 'The number of items in the response.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description: 'A token that can be used to retrieve the next page of the response.',
          })
          .exactOptional(),
      }),
      z.object({
        data: z.array(
          z.strictObject({
            data: z
              .object({})
              .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
            id: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
          }),
        ),
      }),
    ),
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
    z.object({
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      data: z
        .object({})
        .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
      id: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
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
    z.object({
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      data: z
        .object({})
        .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
      id: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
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
    z.object({
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      appId: z.string().min(8).exactOptional(),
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
    z.object({
      pageToken: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.object({
        count: z
          .int()
          .min(0)
          .max(100)
          .default(100)
          .meta({ description: 'The number of items in the response.' })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({
            description: 'A token that can be used to retrieve the next page of the response.',
          })
          .exactOptional(),
      }),
      z.object({
        data: z.array(
          z.strictObject({
            data: z
              .object({})
              .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
            id: z.uuid().meta({ description: 'Geofence ID' }),
          }),
        ),
      }),
    ),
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
  .input(z.object({ geofenceId: z.uuid() }))
  .output(
    z.strictObject({
      data: z
        .object({})
        .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
      id: z.uuid().meta({ description: 'Geofence ID' }),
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
  .input(z.object({ geofenceId: z.uuid() }))
  .output(
    z.strictObject({
      data: z
        .object({})
        .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
      id: z.uuid().meta({ description: 'Geofence ID' }),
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
  .input(z.object({ geofenceId: z.uuid() }))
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
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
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
    z.object({
      pageToken: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(
    z
      .intersection(
        z.object({
          count: z
            .int()
            .min(0)
            .max(100)
            .default(100)
            .meta({ description: 'The number of items in the response.' })
            .exactOptional(),
          pageToken: z
            .string()
            .meta({
              description: 'A token that can be used to retrieve the next page of the response.',
            })
            .exactOptional(),
        }),
        z.object({
          data: z.array(
            z.strictObject({
              data: z
                .object({})
                .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
              id: z.uuid().meta({ description: 'Sensor rule ID' }),
            }),
          ),
        }),
      )
      .meta({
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
  .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .output(
    z.strictObject({
      data: z
        .object({})
        .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
      id: z.uuid().meta({ description: 'Sensor rule ID' }),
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
  .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
  .output(
    z.strictObject({
      data: z
        .object({})
        .meta({ description: 'Metadata JSON object\n', examples: [{ priority: 'high' }] }),
      id: z.uuid().meta({ description: 'Sensor rule ID' }),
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
  .input(z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }))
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
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
