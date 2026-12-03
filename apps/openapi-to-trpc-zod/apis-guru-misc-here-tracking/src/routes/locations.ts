import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsV4: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        pageToken: z.string().exactOptional(),
        geofenceId: z.uuid().meta({ description: 'Geofence ID' }).exactOptional(),
        name: z.string().exactOptional(),
        street: z.string().exactOptional(),
        city: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        state: z.string().exactOptional(),
        country: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        sort: z
          .xor([
            z.string().regex(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
            z.array(
              z
                .string()
                .regex(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
            ),
          ])
          .exactOptional(),
        externalLocationId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'External location id in external cloud' })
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
          z
            .strictObject({
              address: z
                .object({
                  city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
                  country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
                  postalCode: z
                    .string()
                    .max(10)
                    .meta({ description: 'Postal code' })
                    .exactOptional(),
                  state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
                  street: z
                    .string()
                    .max(100)
                    .meta({ description: 'Street address' })
                    .exactOptional(),
                })
                .meta({ description: 'Location address.' })
                .exactOptional(),
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the location.' })
                .exactOptional(),
              externalLocationId: z
                .string()
                .min(1)
                .max(100)
                .meta({ description: 'External location id in external cloud' })
                .exactOptional(),
              geofenceId: z
                .uuid()
                .meta({
                  description:
                    'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
                })
                .exactOptional(),
              location: z
                .object({
                  lat: z
                    .number()
                    .min(-90)
                    .max(90)
                    .meta({
                      description:
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                    }),
                  lng: z
                    .number()
                    .min(-180)
                    .max(180)
                    .meta({
                      description:
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                    }),
                })
                .meta({ description: 'Location coordinates.' })
                .exactOptional(),
              locationId: z
                .string()
                .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Location ID' }),
              name: z
                .string()
                .max(50)
                .meta({ description: 'Name of the location.' })
                .exactOptional(),
            })
            .meta({
              description: 'Location object body.',
              examples: [
                {
                  description: 'Rostock Port Hafenbecken C',
                  geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
                  location: { lat: 54.155147, lng: 12.12204 },
                  locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
                  name: 'Rostock Port',
                },
              ],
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
        total: z.int().meta({ description: 'Total number of locations for query' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsV4: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        address: z
          .object({
            city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
            country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
            postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
            state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
            street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
          })
          .meta({ description: 'Location address.' })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the location.' })
          .exactOptional(),
        externalLocationId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'External location id in external cloud' })
          .exactOptional(),
        geofenceId: z
          .uuid()
          .meta({
            description:
              'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
          })
          .exactOptional(),
        location: z
          .object({
            lat: z
              .number()
              .min(-90)
              .max(90)
              .meta({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
            lng: z
              .number()
              .min(-180)
              .max(180)
              .meta({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
          })
          .meta({ description: 'Location coordinates.' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the location.' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Location ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4: t.procedure
    .input(
      z.object({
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4LocationId: t.procedure
    .input(
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      }),
    )
    .output(
      z
        .strictObject({
          address: z
            .object({
              city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
              country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
              postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
              state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
              street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
            })
            .meta({ description: 'Location address.' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the location.' })
            .exactOptional(),
          externalLocationId: z
            .string()
            .min(1)
            .max(100)
            .meta({ description: 'External location id in external cloud' })
            .exactOptional(),
          geofenceId: z
            .uuid()
            .meta({
              description:
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            })
            .exactOptional(),
          location: z
            .object({
              lat: z
                .number()
                .min(-90)
                .max(90)
                .meta({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
              lng: z
                .number()
                .min(-180)
                .max(180)
                .meta({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
            })
            .meta({ description: 'Location coordinates.' })
            .exactOptional(),
          locationId: z
            .string()
            .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Location ID' }),
          name: z.string().max(50).meta({ description: 'Name of the location.' }).exactOptional(),
        })
        .meta({
          description: 'Location object body.',
          examples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
              name: 'Rostock Port',
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsV4LocationId: t.procedure
    .input(
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        address: z
          .object({
            city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
            country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
            postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
            state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
            street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
          })
          .meta({ description: 'Location address.' })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the location.' })
          .exactOptional(),
        externalLocationId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'External location id in external cloud' })
          .exactOptional(),
        geofenceId: z
          .uuid()
          .meta({
            description:
              'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
          })
          .exactOptional(),
        location: z
          .object({
            lat: z
              .number()
              .min(-90)
              .max(90)
              .meta({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
            lng: z
              .number()
              .min(-180)
              .max(180)
              .meta({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
          })
          .meta({ description: 'Location coordinates.' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the location.' }).exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          address: z
            .object({
              city: z.string().max(100).meta({ description: 'City' }).exactOptional(),
              country: z.string().max(100).meta({ description: 'Country' }).exactOptional(),
              postalCode: z.string().max(10).meta({ description: 'Postal code' }).exactOptional(),
              state: z.string().max(100).meta({ description: 'State' }).exactOptional(),
              street: z.string().max(100).meta({ description: 'Street address' }).exactOptional(),
            })
            .meta({ description: 'Location address.' })
            .exactOptional(),
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Description of the location.' })
            .exactOptional(),
          externalLocationId: z
            .string()
            .min(1)
            .max(100)
            .meta({ description: 'External location id in external cloud' })
            .exactOptional(),
          geofenceId: z
            .uuid()
            .meta({
              description:
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
            })
            .exactOptional(),
          location: z
            .object({
              lat: z
                .number()
                .min(-90)
                .max(90)
                .meta({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
              lng: z
                .number()
                .min(-180)
                .max(180)
                .meta({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
            })
            .meta({ description: 'Location coordinates.' })
            .exactOptional(),
          locationId: z
            .string()
            .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Location ID' }),
          name: z.string().max(50).meta({ description: 'Name of the location.' }).exactOptional(),
        })
        .meta({
          description: 'Location object body.',
          examples: [
            {
              description: 'Rostock Port Hafenbecken C',
              geofenceId: '57713e50-194e-4803-8ca6-1e794e916094',
              location: { lat: 54.155147, lng: 12.12204 },
              locationId: 'LOC-61a3fba0-cb44-405f-816c-c2aec73a1add',
              name: 'Rostock Port',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4LocationId: t.procedure
    .input(
      z.object({
        locationId: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
