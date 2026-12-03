import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLocationsV4 = os
  .route({
    method: 'GET',
    path: '/locations/v4',
    tags: ['Locations'],
    summary: 'Gets all locations',
    description: 'Gets all locations of the project.\n',
    successDescription:
      'Response body contains an array of location objects, count indicating the number of\nreturned items, limit indicating the requested maximum amount of records to be returned\nand pageToken for the next page if available.\n',
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
      'geofenceId?': type('string.uuid').describe('Geofence ID'),
      'name?': type('string'),
      'street?': type('string'),
      'city?': type('string'),
      'postalCode?': type('string'),
      'state?': type('string'),
      'country?': type('string'),
      'locationId?': type('string'),
      'sort?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').and(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').and(
                /^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/,
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'externalLocationId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('External location id in external cloud'),
    }),
  )
  .output(
    type({
      count: type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      items: type(
        type({
          'address?': type({
            'city?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('City'),
            'country?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Country'),
            'postalCode?': type('string')
              .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
              .describe('Postal code'),
            'state?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('State'),
            'street?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Street address'),
          }).describe('Location address.'),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Description of the location.'),
          'externalLocationId?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('External location id in external cloud'),
          'geofenceId?': type('string.uuid').describe(
            'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
          ),
          'location?': type({
            lat: type('number >= -90 & number <= 90').describe(
              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
            ),
            lng: type('number >= -180 & number <= 180').describe(
              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
            ),
          }).describe('Location coordinates.'),
          locationId: type('string')
            .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Location ID'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Name of the location.'),
          '+': 'reject',
        }).describe('Location object body.'),
      ).array(),
      limit: type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      'total?': type('number.integer').describe('Total number of locations for query'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLocationsV4 = os
  .route({
    method: 'POST',
    path: '/locations/v4',
    tags: ['Locations'],
    summary: 'Creates a location',
    description:
      'Creates a new location.\nA location consists of latitude/longitude coordinate pair and/or geofenceId.\nA name, description, and address of the location may be provided.\n',
    successStatus: 201,
    successDescription: 'Created.\n\nThe location has been successfully created.\n',
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'address?': type({
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('City'),
        'country?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Country'),
        'postalCode?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Postal code'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('State'),
        'street?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Street address'),
      }).describe('Location address.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the location.'),
      'externalLocationId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('External location id in external cloud'),
      'geofenceId?': type('string.uuid').describe(
        'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
      ),
      'location?': type({
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
      }).describe('Location coordinates.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the location.'),
    }),
  )
  .output(
    type({
      locationId: type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Location ID'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationsV4 = os
  .route({
    method: 'DELETE',
    path: '/locations/v4',
    tags: ['Locations'],
    summary: 'Deletes all locations',
    description:
      'Deletes all locations of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription: 'Successful (no content).\n\nAll locations were successfully deleted.\n',
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsV4Health = os
  .route({
    method: 'GET',
    path: '/locations/v4/health',
    tags: ['Locations'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsV4Version = os
  .route({
    method: 'GET',
    path: '/locations/v4/version',
    tags: ['Locations'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLocationsV4LocationId = os
  .route({
    method: 'GET',
    path: '/locations/v4/{locationId}',
    tags: ['Locations'],
    summary: 'Gets a location details',
    description: 'Gets details of the location `locationId`.\n',
    successDescription: 'Success.\n\nThe location information was returned\n',
  })
  .input(
    type({
      locationId: type('string').and(
        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    }),
  )
  .output(
    type({
      'address?': type({
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('City'),
        'country?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Country'),
        'postalCode?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Postal code'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('State'),
        'street?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Street address'),
      }).describe('Location address.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the location.'),
      'externalLocationId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('External location id in external cloud'),
      'geofenceId?': type('string.uuid').describe(
        'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      ),
      'location?': type({
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
      }).describe('Location coordinates.'),
      locationId: type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Location ID'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the location.'),
      '+': 'reject',
    }).describe('Location object body.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLocationsV4LocationId = os
  .route({
    method: 'PUT',
    path: '/locations/v4/{locationId}',
    tags: ['Locations'],
    summary: 'Updates a location details',
    description:
      'Updates the location `locationId` details. A location consists of latitude/longitude coordinate pair and/or geofenceId.\nA name, description, and address of the location may be provided.\nThe old location definition will be replaced, meaning that\nfull location body should be provided. After a successful update, the response provides\nthe updated location details.\n',
    successDescription: 'Success.\n\nThe location information was updated\n',
  })
  .input(
    type({
      locationId: type('string').and(
        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
      'address?': type({
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('City'),
        'country?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Country'),
        'postalCode?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Postal code'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('State'),
        'street?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Street address'),
      }).describe('Location address.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the location.'),
      'externalLocationId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('External location id in external cloud'),
      'geofenceId?': type('string.uuid').describe(
        'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
      ),
      'location?': type({
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
      }).describe('Location coordinates.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the location.'),
    }),
  )
  .output(
    type({
      'address?': type({
        'city?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('City'),
        'country?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Country'),
        'postalCode?': type('string')
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
          .describe('Postal code'),
        'state?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('State'),
        'street?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Street address'),
      }).describe('Location address.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Description of the location.'),
      'externalLocationId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('External location id in external cloud'),
      'geofenceId?': type('string.uuid').describe(
        'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
      ),
      'location?': type({
        lat: type('number >= -90 & number <= 90').describe(
          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
        ),
        lng: type('number >= -180 & number <= 180').describe(
          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
        ),
      }).describe('Location coordinates.'),
      locationId: type('string')
        .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Location ID'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('Name of the location.'),
      '+': 'reject',
    }).describe('Location object body.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLocationsV4LocationId = os
  .route({
    method: 'DELETE',
    path: '/locations/v4/{locationId}',
    tags: ['Locations'],
    summary: 'Deletes a location',
    description:
      'Deletes the location `locationId`.\n\n***NOTE***: A location can not be deleted if the location is referred by any shipment or\nshipment plan.\n',
    successStatus: 204,
    successDescription: 'Successful (no content).\n\nThe location was successfully deleted.\n',
  })
  .input(
    type({
      locationId: type('string').and(
        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
