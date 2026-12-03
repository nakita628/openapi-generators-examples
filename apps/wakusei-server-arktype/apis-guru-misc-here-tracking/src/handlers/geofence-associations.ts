import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGeofenceAssociationsV2Health = os
  .route({
    method: 'GET',
    path: '/geofence-associations/v2/health',
    tags: ['Geofence Associations'],
    summary: 'Gets service health',
    deprecated: true,
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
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
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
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
    type({
      geofenceId: type('string.uuid'),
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
    )
      .and(
        type({
          'data?': type(
            type({
              'appId?': type('string')
                .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
                .describe('Virtual device application ID, only present when the device is virtual'),
              'externalId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Virtual device external ID, only present when the device is virtual'),
              trackingId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe(
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                ),
            }).describe('Response body contains a single device object.\n'),
          ).array(),
        }),
      )
      .describe(
        'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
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
    type({
      geofenceId: type('string.uuid'),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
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
    type({
      geofenceId: type('string.uuid'),
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        ),
      'appId?': type('string').narrow(
        (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
