import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
      v.metadata({ examples: [{ message: 'healthy' }] }),
    ),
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
    v.pipe(
      v.any(),
      v.description(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    ),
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
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
            data: v.array(
              v.pipe(
                v.object({
                  appId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(8)),
                      v.description(
                        'Virtual device application ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description(
                        'Virtual device external ID, only present when the device is virtual',
                      ),
                    ),
                  ),
                  trackingId: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                    ),
                  ),
                }),
                v.description('Response body contains a single device object.\n'),
              ),
            ),
          }),
        ),
      ]),
      v.description(
        'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
      ),
    ),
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
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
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
    v.object({
      geofenceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trackingId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      ),
      appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
