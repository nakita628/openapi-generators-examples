import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const associationsRouter = t.router({
  putAssociationsV3DevicesBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          newRules: Schema.StructWithRest(
            Schema.Struct({
              geofenceIds: Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
              )
                .check(Schema.isMaxLength(15))
                .annotate({ description: 'Array of geofence IDs' }),
              ruleIds: Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              )
                .check(Schema.isMaxLength(15))
                .annotate({ description: 'Array of rule IDs' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
              ),
            )
            .annotate({ description: 'Rules to be associated to the devices' }),
          oldRules: Schema.StructWithRest(
            Schema.Struct({
              geofenceIds: Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
              )
                .check(Schema.isMaxLength(15))
                .annotate({ description: 'Array of geofence IDs' }),
              ruleIds: Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              )
                .check(Schema.isMaxLength(15))
                .annotate({ description: 'Array of rule IDs' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['geofenceIds', 'ruleIds'].includes(key)),
              ),
            )
            .annotate({ description: 'Rules to be disassociated from the devices' }),
          trackingIds: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description: 'Array of tracking IDs (external IDs are also permitted here)',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssociationsV3DevicesTrackingIdBatchCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          geofenceIds: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
          )
            .check(Schema.isMaxLength(15))
            .annotate({ description: 'Array of geofence IDs' }),
          ruleIds: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Must be a valid UUIDv4.\n',
            }),
          )
            .check(Schema.isMaxLength(15))
            .annotate({ description: 'Array of rule IDs' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssociationsV3DevicesTrackingIdBatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          geofenceIds: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
          )
            .check(Schema.isMaxLength(15))
            .annotate({ description: 'Array of geofence IDs' }),
          ruleIds: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Must be a valid UUIDv4.\n',
            }),
          )
            .check(Schema.isMaxLength(15))
            .annotate({ description: 'Array of rule IDs' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsV3GeofencesGeofenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  appId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 8, {
                        expected: 'a string of at least 8 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    }),
                  ),
                  externalId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    }),
                  ),
                  trackingId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                }).annotate({ description: 'Response body contains a single device object.\n' }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsV3Health: t.procedure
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
  getAssociationsV3RulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  appId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 8, {
                        expected: 'a string of at least 8 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    }),
                  ),
                  externalId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    }),
                  ),
                  trackingId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                }).annotate({ description: 'Response body contains a single device object.\n' }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsV3SensorsSensorRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  appId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 8, {
                        expected: 'a string of at least 8 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    }),
                  ),
                  externalId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    }),
                  ),
                  trackingId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                }).annotate({ description: 'Response body contains a single device object.\n' }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of device objects, count indicating the number of returned devices,\nand pageToken if available. If no devices are found, an object with empty data array is returned.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsV3Version: t.procedure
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
  getAssociationsV3TrackingIdGeofences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          type: Schema.optionalKey(Schema.Array(Schema.Literals(['circle', 'polygon', 'poi']))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  geofence: Schema.Union([
                    Schema.Struct({
                      definition: Schema.Struct({
                        center: Schema.Struct({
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
                        }).annotate({
                          description: 'The coordinates of the center point of the circle.',
                        }),
                        floor: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 100, {
                                expected: 'a string of at most 100 characters',
                              }),
                            ).annotate({ description: 'The building ID' }),
                            level: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-999),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({
                                description: 'The floor of the geofence in integer format',
                              }),
                            ),
                            name: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 255, {
                                expected: 'a string of at most 255 characters',
                              }),
                            ).annotate({ description: 'The building name' }),
                          }).annotate({ description: 'The building associated with the geofence' }),
                        ),
                        radius: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                          description: 'The radius of the circle in meters.',
                        }),
                      }).annotate({
                        description: 'An object that defines the area of a circular geofence',
                      }),
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1000, {
                            expected: 'a string of at most 1000 characters',
                          }),
                        ).annotate({
                          description:
                            'A description of the area that the geofence encloses and the purpose of the geofence.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'A human-readable name of the geofence.' }),
                      ),
                      type: Schema.Literal('circle').annotate({
                        description: 'The geofence type.',
                      }),
                    }),
                    Schema.Struct({
                      definition: Schema.Struct({
                        floor: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 100, {
                                expected: 'a string of at most 100 characters',
                              }),
                            ).annotate({ description: 'The building ID' }),
                            level: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isGreaterThanOrEqualTo(-999),
                                Schema.isLessThanOrEqualTo(999),
                              ).annotate({
                                description: 'The floor of the geofence in integer format',
                              }),
                            ),
                            name: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 255, {
                                expected: 'a string of at most 255 characters',
                              }),
                            ).annotate({ description: 'The building name' }),
                          }).annotate({ description: 'The building associated with the geofence' }),
                        ),
                        points: Schema.Array(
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
                          }),
                        )
                          .check(Schema.isMinLength(3), Schema.isMaxLength(10))
                          .annotate({
                            description:
                              'An array of points that define the polygon. A minimum of three and a maximum of ten points is required.',
                          }),
                      }).annotate({
                        description: 'An object that defines the area of a polygonal geofence.',
                      }),
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1000, {
                            expected: 'a string of at most 1000 characters',
                          }),
                        ).annotate({
                          description:
                            'A description of the area that the geofence encloses and the purpose of the geofence.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'A human-readable name of the geofence.' }),
                      ),
                      type: Schema.Literal('polygon').annotate({
                        description: 'The geofence type.',
                      }),
                    }),
                    Schema.Struct({
                      definition: Schema.optionalKey(
                        Schema.Struct({
                          floor: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 100, {
                                  expected: 'a string of at most 100 characters',
                                }),
                              ).annotate({ description: 'The building ID' }),
                              level: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-999),
                                  Schema.isLessThanOrEqualTo(999),
                                ).annotate({
                                  description: 'The floor of the geofence in integer format',
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ).annotate({ description: 'The building name' }),
                            }).annotate({
                              description: 'The building associated with the geofence',
                            }),
                          ),
                          location: Schema.optionalKey(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 255, {
                                    expected: 'a string of at most 255 characters',
                                  }),
                                ).annotate({ description: 'Address' }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 255, {
                                    expected: 'a string of at most 255 characters',
                                  }),
                                ).annotate({ description: 'Country' }),
                              ),
                              position: Schema.optionalKey(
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
                                }).annotate({
                                  description: 'Coordinates for visualization purposes',
                                }),
                              ),
                              room: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ).annotate({ description: 'The room ID' }),
                              ),
                            }).annotate({ description: 'Details of the geofence location' }),
                          ),
                        }).annotate({
                          description: 'An object that defines the area of a POI geofence.',
                        }),
                      ),
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1000, {
                            expected: 'a string of at most 1000 characters',
                          }),
                        ).annotate({
                          description:
                            'A description of the area that the geofence encloses and the purpose of the geofence.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'A human-readable name of the geofence.' }),
                      ),
                      trainingStatus: Schema.Struct({
                        metadata: Schema.optionalKey(
                          Schema.Struct({
                            coordinate: Schema.optionalKey(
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
                              }).annotate({ description: 'Training data position' }),
                            ),
                            timestamp: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({ description: 'Training data timestamp' }),
                            ),
                            trackingId: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 50, {
                                  expected: 'a string of at most 50 characters',
                                }),
                              ).annotate({
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                              }),
                            ),
                            usedWlanApCount: Schema.Number.annotate({
                              description: 'The number of WLAN access point used in training',
                            }),
                          }),
                        ),
                        trained: Schema.Boolean.annotate({
                          description: 'True if the POI geofence is trained',
                        }),
                      }),
                      type: Schema.Literal('poi').annotate({ description: 'The geofence type.' }),
                    }),
                  ]),
                  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Geofence ID' }),
                }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of geofence objects. `count` indicates the number of returned geofences, and `pageToken` indicates the next available page in the matching result set. If no geofences are found, an object with empty data array is returned.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssociationsV3TrackingIdGeofencesGeofenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssociationsV3TrackingIdGeofencesGeofenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsV3TrackingIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  rule: Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({ description: 'Rule description' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Rule name' }),
                        ),
                        threshold: Schema.StructWithRest(
                          Schema.Struct({
                            durationS: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: 'Duration in seconds' }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        )
                          .check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['durationS'].includes(key)),
                            ),
                          )
                          .annotate({
                            description:
                              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                          }),
                        type: Schema.Literal('detention').annotate({
                          description: 'The rule type',
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['description', 'name', 'threshold', 'type'].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({ description: 'Rule description' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Rule name' }),
                        ),
                        threshold: Schema.StructWithRest(
                          Schema.Struct({
                            durationS: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: 'Duration in seconds' }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        )
                          .check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['durationS'].includes(key)),
                            ),
                          )
                          .annotate({
                            description:
                              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                          }),
                        type: Schema.Literal('dwelling').annotate({ description: 'The rule type' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['description', 'name', 'threshold', 'type'].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({ description: 'Rule description' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Rule name' }),
                        ),
                        threshold: Schema.StructWithRest(
                          Schema.Struct({
                            durationS: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0),
                              Schema.isLessThanOrEqualTo(2147483647),
                            ).annotate({ description: 'Duration in seconds' }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        )
                          .check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['durationS'].includes(key)),
                            ),
                          )
                          .annotate({
                            description:
                              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                          }),
                        type: Schema.Literal('utilization').annotate({
                          description: 'The rule type',
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['description', 'name', 'threshold', 'type'].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({ description: 'Rule description' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Rule name' }),
                        ),
                        type: Schema.Literal('online').annotate({ description: 'The rule type' }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['description', 'name', 'type'].includes(key),
                        ),
                      ),
                    ),
                  ]),
                  ruleId: Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Must be a valid UUIDv4.\n',
                  }),
                }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of rule objects, count indicating the number of returned rules,\nand pageToken if available. If no rules are found, an object with empty data array is returned.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssociationsV3TrackingIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssociationsV3TrackingIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ruleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsV3TrackingIdSensors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  description: Schema.optionalKey(Schema.String),
                  id: Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Must be a valid UUIDv4.\n',
                  }),
                  name: Schema.optionalKey(Schema.String),
                  range: Schema.optionalKey(
                    Schema.Struct({
                      begin: Schema.Number.annotate({ description: 'The lower threshold value.' }),
                      end: Schema.Number.annotate({ description: 'The upper threshold value.' }),
                    }),
                  ),
                  threshold: Schema.optionalKey(
                    Schema.Struct({
                      value: Schema.Number.annotate({ description: 'Threshold value' }),
                    }),
                  ),
                  type: Schema.Literals([
                    'attach',
                    'battery',
                    'humidity',
                    'pressure',
                    'tamper',
                    'temperature',
                    'acceleration',
                  ]).annotate({ description: 'The sensor type.' }),
                }).annotate({ description: 'Response body contains a single sensor rule object' }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssociationsV3TrackingIdSensorsSensorRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssociationsV3TrackingIdSensorsSensorRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
