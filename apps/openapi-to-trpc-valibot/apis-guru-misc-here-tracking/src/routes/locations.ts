import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsV4: t.procedure
    .input(
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        pageToken: v.optional(v.string()),
        geofenceId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
        ),
        name: v.optional(v.string()),
        street: v.optional(v.string()),
        city: v.optional(v.string()),
        postalCode: v.optional(v.string()),
        state: v.optional(v.string()),
        country: v.optional(v.string()),
        locationId: v.optional(v.string()),
        sort: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
            ),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/),
              ),
            ),
          ]),
        ),
        externalLocationId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('External location id in external cloud'),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          v.description('Number of items returned in the response'),
        ),
        items: v.array(
          v.pipe(
            v.strictObject({
              address: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
                      country: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(100)),
                        v.description('Country'),
                      ),
                      postalCode: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(10)),
                        v.description('Postal code'),
                      ),
                      state: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(100)),
                        v.description('State'),
                      ),
                      street: v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(100)),
                        v.description('Street address'),
                      ),
                    }),
                  ),
                  v.description('Location address.'),
                ),
              ),
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1000)),
                  v.description('Description of the location.'),
                ),
              ),
              externalLocationId: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                  v.description('External location id in external cloud'),
                ),
              ),
              geofenceId: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description(
                    'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
                  ),
                ),
              ),
              location: v.optional(
                v.pipe(
                  v.object({
                    lat: v.pipe(
                      v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                      v.description(
                        'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      ),
                    ),
                    lng: v.pipe(
                      v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                      v.description(
                        'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      ),
                    ),
                  }),
                  v.description('Location coordinates.'),
                ),
              ),
              locationId: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ),
                v.description('Location ID'),
              ),
              name: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(50)),
                  v.description('Name of the location.'),
                ),
              ),
            }),
            v.description('Location object body.'),
            v.metadata({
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
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('Maximum number of items as specified in request'),
        ),
        nextPageToken: v.optional(
          v.pipe(v.string(), v.description('Token to fetch the next page (if exists)')),
        ),
        total: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of locations for query'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsV4: t.procedure
    .input(
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
          address: v.pipe(
            v.partial(
              v.object({
                city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
                country: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Country')),
                postalCode: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(10)),
                  v.description('Postal code'),
                ),
                state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
                street: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(100)),
                  v.description('Street address'),
                ),
              }),
            ),
            v.description('Location address.'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Description of the location.'),
          ),
          externalLocationId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('External location id in external cloud'),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
            ),
          ),
          location: v.pipe(
            v.object({
              lat: v.pipe(
                v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                v.description(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
              ),
              lng: v.pipe(
                v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                v.description(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              ),
            }),
            v.description('Location coordinates.'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Name of the location.'),
          ),
        }),
      ),
    )
    .output(
      v.object({
        locationId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Location ID'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4: t.procedure
    .input(
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4LocationId: t.procedure
    .input(
      v.object({
        locationId: v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          address: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
                  country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Country'),
                  ),
                  postalCode: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(10)),
                    v.description('Postal code'),
                  ),
                  state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
                  street: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Street address'),
                  ),
                }),
              ),
              v.description('Location address.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the location.'),
            ),
          ),
          externalLocationId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('External location id in external cloud'),
            ),
          ),
          geofenceId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
              ),
            ),
          ),
          location: v.optional(
            v.pipe(
              v.object({
                lat: v.pipe(
                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                  v.description(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                ),
                lng: v.pipe(
                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                  v.description(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                ),
              }),
              v.description('Location coordinates.'),
            ),
          ),
          locationId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Location ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the location.')),
          ),
        }),
        v.description('Location object body.'),
        v.metadata({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationsV4LocationId: t.procedure
    .input(
      v.object({
        locationId: v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
        address: v.optional(
          v.pipe(
            v.partial(
              v.object({
                city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
                country: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('Country')),
                postalCode: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(10)),
                  v.description('Postal code'),
                ),
                state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
                street: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(100)),
                  v.description('Street address'),
                ),
              }),
            ),
            v.description('Location address.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('Description of the location.'),
          ),
        ),
        externalLocationId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('External location id in external cloud'),
          ),
        ),
        geofenceId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.object({
              lat: v.pipe(
                v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                v.description(
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                ),
              ),
              lng: v.pipe(
                v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                v.description(
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                ),
              ),
            }),
            v.description('Location coordinates.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the location.')),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          address: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  city: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('City')),
                  country: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Country'),
                  ),
                  postalCode: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(10)),
                    v.description('Postal code'),
                  ),
                  state: v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('State')),
                  street: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Street address'),
                  ),
                }),
              ),
              v.description('Location address.'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the location.'),
            ),
          ),
          externalLocationId: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
              v.description('External location id in external cloud'),
            ),
          ),
          geofenceId: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
              ),
            ),
          ),
          location: v.optional(
            v.pipe(
              v.object({
                lat: v.pipe(
                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                  v.description(
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                  ),
                ),
                lng: v.pipe(
                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                  v.description(
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                  ),
                ),
              }),
              v.description('Location coordinates.'),
            ),
          ),
          locationId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Location ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Name of the location.')),
          ),
        }),
        v.description('Location object body.'),
        v.metadata({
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4LocationId: t.procedure
    .input(
      v.object({
        locationId: v.pipe(
          v.string(),
          v.regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
