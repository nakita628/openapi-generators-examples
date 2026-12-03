import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsV4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          pageToken: Schema.optionalKey(Schema.String),
          geofenceId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
          ),
          name: Schema.optionalKey(Schema.String),
          street: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          postalCode: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          locationId: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/,
                ),
              ),
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(
                    /^(locationId|name|street|city|postalCode|state|country):(asc|desc)$/,
                  ),
                ),
              ),
            ]),
          ),
          externalLocationId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'External location id in external cloud' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Number of items returned in the response' }),
            items: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ).annotate({ description: 'City' }),
                      ),
                      country: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ).annotate({ description: 'Country' }),
                      ),
                      postalCode: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 10, {
                            expected: 'a string of at most 10 characters',
                          }),
                        ).annotate({ description: 'Postal code' }),
                      ),
                      state: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ).annotate({ description: 'State' }),
                      ),
                      street: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ).annotate({ description: 'Street address' }),
                      ),
                    }).annotate({ description: 'Location address.' }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1000, {
                        expected: 'a string of at most 1000 characters',
                      }),
                    ).annotate({ description: 'Description of the location.' }),
                  ),
                  externalLocationId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({ description: 'External location id in external cloud' }),
                  ),
                  geofenceId: Schema.optionalKey(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description:
                        'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
                    }),
                  ),
                  location: Schema.optionalKey(
                    Schema.Struct({
                      lat: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-90),
                        Schema.isLessThanOrEqualTo(90),
                      ).annotate({
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(-180),
                        Schema.isLessThanOrEqualTo(180),
                      ).annotate({
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                    }).annotate({ description: 'Location coordinates.' }),
                  ),
                  locationId: Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Location ID' }),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Name of the location.' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'address',
                        'description',
                        'externalLocationId',
                        'geofenceId',
                        'location',
                        'locationId',
                        'name',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Location object body.',
                  jsonSchemaExamples: [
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
            limit: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
            ),
            total: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of locations for query',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationsV4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'City' }),
              ),
              country: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'Country' }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 10, {
                    expected: 'a string of at most 10 characters',
                  }),
                ).annotate({ description: 'Postal code' }),
              ),
              state: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'State' }),
              ),
              street: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'Street address' }),
              ),
            }).annotate({ description: 'Location address.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the location.' }),
          ),
          externalLocationId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'External location id in external cloud' }),
          ),
          geofenceId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-90),
                Schema.isLessThanOrEqualTo(90),
              ).annotate({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-180),
                Schema.isLessThanOrEqualTo(180),
              ).annotate({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
            }).annotate({ description: 'Location coordinates.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the location.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Location ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationsV4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Health: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Health status' })),
        }).annotate({ jsonSchemaExamples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4Version: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsV4LocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            address: Schema.optionalKey(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'City' }),
                ),
                country: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'Country' }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 10, {
                      expected: 'a string of at most 10 characters',
                    }),
                  ).annotate({ description: 'Postal code' }),
                ),
                state: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'State' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'Street address' }),
                ),
              }).annotate({ description: 'Location address.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the location.' }),
            ),
            externalLocationId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'External location id in external cloud' }),
            ),
            geofenceId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
              }),
            ),
            location: Schema.optionalKey(
              Schema.Struct({
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              }).annotate({ description: 'Location coordinates.' }),
            ),
            locationId: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Location ID' }),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the location.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'address',
                  'description',
                  'externalLocationId',
                  'geofenceId',
                  'location',
                  'locationId',
                  'name',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Location object body.',
            jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ),
          address: Schema.optionalKey(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'City' }),
              ),
              country: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'Country' }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 10, {
                    expected: 'a string of at most 10 characters',
                  }),
                ).annotate({ description: 'Postal code' }),
              ),
              state: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'State' }),
              ),
              street: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({ description: 'Street address' }),
              ),
            }).annotate({ description: 'Location address.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the location.' }),
          ),
          externalLocationId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'External location id in external cloud' }),
          ),
          geofenceId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional geofence ID associated with the location. A geofence with the specified ID must exist.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-90),
                Schema.isLessThanOrEqualTo(90),
              ).annotate({
                description:
                  'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
              }),
              lng: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(-180),
                Schema.isLessThanOrEqualTo(180),
              ).annotate({
                description:
                  'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
              }),
            }).annotate({ description: 'Location coordinates.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the location.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            address: Schema.optionalKey(
              Schema.Struct({
                city: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'City' }),
                ),
                country: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'Country' }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 10, {
                      expected: 'a string of at most 10 characters',
                    }),
                  ).annotate({ description: 'Postal code' }),
                ),
                state: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'State' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ description: 'Street address' }),
                ),
              }).annotate({ description: 'Location address.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the location.' }),
            ),
            externalLocationId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'External location id in external cloud' }),
            ),
            geofenceId: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Optional geofenceId associated with the location. Has to match an existing geofenceId.',
              }),
            ),
            location: Schema.optionalKey(
              Schema.Struct({
                lat: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-90),
                  Schema.isLessThanOrEqualTo(90),
                ).annotate({
                  description:
                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                }),
                lng: Schema.Number.check(
                  Schema.isGreaterThanOrEqualTo(-180),
                  Schema.isLessThanOrEqualTo(180),
                ).annotate({
                  description:
                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                }),
              }).annotate({ description: 'Location coordinates.' }),
            ),
            locationId: Schema.String.check(
              Schema.isPattern(
                /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Location ID' }),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the location.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'address',
                  'description',
                  'externalLocationId',
                  'geofenceId',
                  'location',
                  'locationId',
                  'name',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Location object body.',
            jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationId: Schema.String.check(
            Schema.isPattern(
              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
