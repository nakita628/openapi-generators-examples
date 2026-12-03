import { os } from '@orpc/server'
import * as z from 'zod'

export const getGeofenceAssociationsV2Health = os
  .route({
    method: 'GET',
    path: '/geofence-associations/v2/health',
    tags: ['Geofence Associations'],
    summary: 'Gets service health',
    deprecated: true,
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGeofenceAssociationsV2Version = os
  .route({
    method: 'GET',
    path: '/geofence-associations/v2/version',
    tags: ['Geofence Associations'],
    summary: 'Gets service version',
    deprecated: true,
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

export const getGeofenceAssociationsV2GeofenceIdDevices = os
  .route({
    method: 'GET',
    path: '/geofence-associations/v2/{geofenceId}/devices',
    tags: ['Geofence Associations'],
    summary: 'Gets all devices associated with a geofence',
    description: 'Returns all devices associated with the geofence `geofenceId`.\n',
    deprecated: true,
    successDescription: 'Successful',
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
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
          data: z
            .array(
              z
                .object({
                  appId: z
                    .string()
                    .min(8)
                    .meta({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  externalId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    })
                    .exactOptional(),
                  trackingId: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    }),
                })
                .meta({ description: 'Response body contains a single device object.\n' }),
            )
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGeofenceAssociationsV2GeofenceIdTrackingId = os
  .route({
    method: 'PUT',
    path: '/geofence-associations/v2/{geofenceId}/{trackingId}',
    tags: ['Geofence Associations'],
    summary: 'Associates a device with a geofence',
    description:
      'Associates the device with `trackingId` to the geofence with `geofenceId`. \nWhenever the device enters or exits the associated geofence, an event is generated.\n',
    deprecated: true,
    successDescription: 'Successful\n\nDevice was already associated with the geofence\n',
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGeofenceAssociationsV2GeofenceIdTrackingId = os
  .route({
    method: 'DELETE',
    path: '/geofence-associations/v2/{geofenceId}/{trackingId}',
    tags: ['Geofence Associations'],
    summary: 'Disassociates a device and a geofence',
    description:
      'Deletes an association between the geofence `geofenceId` and the device `trackingId`.\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nThe association was successfully removed.\n',
  })
  .input(
    z.object({
      geofenceId: z.uuid(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      appId: z.string().min(8).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
