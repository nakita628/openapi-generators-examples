import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const registryRouter = t.router({
  getRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceOrExternalId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Device ID of a provisioned device' }),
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
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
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
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['trackingId'].includes(key)),
            ),
          )
          .annotate({
            jsonSchemaExamples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceOrExternalId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Device ID of a provisioned device' }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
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
          ownerAppId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ).annotate({
              description:
                "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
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
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['trackingId'].includes(key)),
            ),
          )
          .annotate({
            jsonSchemaExamples: [{ trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' }],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2DevicesDeviceOrExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceOrExternalId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Device ID of a provisioned device' }),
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
  getRegistryV2Health: t.procedure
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
  getRegistryV2Licenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Start of returned block from a list. Default 0.' }),
          endIndex: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'End of returned block from a list. Default 100.' }),
          projectIds: Schema.optionalKey(
            Schema.Union([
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
              Schema.Array(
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
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique())
                .annotate({ description: 'Project id list' }),
            ]),
          ),
          projectTypes: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['indoor', 'tracking', 'trackingAzure', 'lastmile']).annotate({
                description: 'Project type',
              }),
              Schema.Array(
                Schema.Literals(['indoor', 'tracking', 'trackingAzure', 'lastmile']).annotate({
                  description: 'Project type',
                }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(4), Schema.isUnique())
                .annotate({ description: 'Project types array' }),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'End of returned block from a list. Default 100.' }),
          licenses: Schema.Array(
            Schema.Struct({
              appId: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 8, {
                    expected: 'a string of at least 8 characters',
                  }),
                ).annotate({ description: 'A project application id.' }),
              ),
              expired: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'True if a license has expired.' }),
              ),
              expiryDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'A license expiration date.' }),
              ),
              features: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Features supported by the license plan.',
                }),
              ),
              projectDescription: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 250, {
                    expected: 'a string of at most 250 characters',
                  }),
                ).annotate({ description: 'Project description' }),
              ),
              projectHrn: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^hrn:here.*$/)).annotate({
                  description: 'Project HRN',
                }),
              ),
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
              projectName: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Project name' }),
              ),
              quota: Schema.optionalKey(
                Schema.Struct({
                  provisioning: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The number of devices that can still be provisioned.',
                    }),
                  ),
                }),
              ),
              realm: Schema.optionalKey(
                Schema.String.annotate({ description: 'Platform application realm.' }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['evaluation', 'commercial', 'platformApp', 'platform']).annotate({
                  description: 'A license type.',
                }),
              ),
            }),
          ).annotate({ description: 'Developer plan licenses for HERE Tracking' }),
          start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Start of returned block from a list. Default 0.' }),
          total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Total number of elements that can be received with current query.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2Version: t.procedure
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
  getRegistryV2AppIdDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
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
            data: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  appId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    }),
                  ),
                  deviceId: Schema.String.annotate({ description: 'The provisioned device ID' }),
                  externalId: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    }),
                  ),
                  timestamp: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['appId', 'deviceId', 'externalId', 'timestamp'].includes(key),
                  ),
                ),
              ),
            ),
          }).fields,
        }).annotate({
          jsonSchemaExamples: [
            {
              count: 2,
              data: [
                { deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456', timestamp: 1548143359339 },
                {
                  appId: 'jJHUjhytyGJHJFtftgHG',
                  deviceId: 'VRDE-40e87f34-59b9-4bd9-827f-f8ff5a8210e8',
                  externalId: 'my-device-1',
                  timestamp: 1548143359340,
                },
              ],
              pageToken: '027ffffea253d79fc',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
          autoclaim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.Union([
            Schema.Struct({
              count: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ).annotate({ description: 'Number of device credentials requested' }),
            }).annotate({ jsonSchemaExamples: [{ count: 10 }] }),
            Schema.Struct({
              devices: Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'The external ID for the device' }),
                  ),
                }),
              ).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            }).annotate({
              jsonSchemaExamples: [
                { devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] },
              ],
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            jobId: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['jobId'].includes(key)),
            ),
          )
          .annotate({ jsonSchemaExamples: [{ jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2AppIdLicenseCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The number of created device licenses for given `appId`',
            }),
            updatedAt: Schema.String.annotate({
              description: 'Timestamp of the last `count` update',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['count', 'updatedAt'].includes(key)),
            ),
          )
          .annotate({
            jsonSchemaExamples: [{ count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' }],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV2AppIdOneDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
          autoclaim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            deviceId: Schema.String.annotate({ description: 'A newly created device ID.' }),
            deviceSecret: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              }),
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
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['deviceId', 'deviceSecret', 'trackingId'].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'A JSON object containing the newly created device credentials',
            jsonSchemaExamples: [
              {
                deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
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
                Schema.StructWithRest(
                  Schema.Struct({
                    deviceId: Schema.String.annotate({
                      description:
                        'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                    }),
                    deviceSecret: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                      }),
                    ),
                    externalId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Virtual device external ID, only present when provisioning virtual devices.',
                      }),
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
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['deviceId', 'deviceSecret', 'externalId', 'trackingId'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'A JSON object containing the newly created device credentials',
                    jsonSchemaExamples: [
                      {
                        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                      },
                    ],
                  }),
              ),
            ),
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  error: Schema.optionalKey(
                    Schema.Struct({
                      code: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'An HTTP status code',
                      }),
                      details: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          description:
                            'An optional object containing more information about the error',
                        }),
                      ),
                      error: Schema.String.annotate({ description: 'An HTTP error description' }),
                      id: Schema.String.check(Schema.isUUID()).annotate({
                        description: 'An error ID that allows you to trace the error details',
                      }),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Descriptive text that explains the error',
                        }),
                      ),
                    }).annotate({
                      jsonSchemaExamples: [
                        [
                          {
                            code: 401,
                            details: { hereErrorCode: 401306 },
                            error: 'Unauthorized',
                            id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                            message:
                              'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                          },
                        ],
                      ],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID for the device to which error occurred',
                    }),
                  ),
                }),
              ),
            ),
          }).fields,
        }).annotate({
          jsonSchemaExamples: [
            {
              count: 3,
              data: [
                {
                  deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456',
                  deviceSecret: 'qerjpsdujnewppqnqefvli',
                },
                {
                  deviceId: 'c6a22c91-c185-474c-9970-5eea445d92ac',
                  deviceSecret: 'xvbnm,do0e,md;ffgdsle,d',
                },
              ],
              errors: [
                {
                  error: {
                    code: 500,
                    error: 'Internal Server Error',
                    id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                  },
                  id: 'my-device',
                },
              ],
              pageToken: '027ffffea253d79fc',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2JobIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            percent: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'The percentage of the job that was completed at the time of the request.',
            }),
            status: Schema.Literals(['started', 'complete']).annotate({
              description:
                'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['percent', 'status'].includes(key)),
            ),
          )
          .annotate({ jsonSchemaExamples: [{ percent: 10, status: 'started' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistryV2TrackingId: t.procedure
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Device ID of a provisioned device' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistryV2TrackingId: t.procedure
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistryV4ResourcesResourceTypeFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceType: Schema.Literals([
            'device',
            'geofence',
            'location',
            'rule',
            'sensorRule',
            'shipment',
          ]),
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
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
          filters: Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({ key: Schema.Literals(['onlyShipments', 'onlyShipmentPlans']) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['key'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  key: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ description: 'aliasType|labelKey' }),
                  storage: Schema.Literals(['aliases', 'labels']),
                  value: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ).annotate({ description: 'value with wildcards' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['key', 'storage', 'value'].includes(key)),
                ),
              ),
            ]),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'number of items returned in the response',
            }),
            items: Schema.Array(
              Schema.Struct({ resourceId: Schema.String }).annotate({
                description: 'matching resource id',
              }),
            ).annotate({ description: 'Array of matching resource ids' }),
            limit: Schema.Number.check(Schema.isInt()).annotate({
              description: 'number of items as specified in request',
            }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'token to fetch the next page' }),
            ),
            total: Schema.Number.check(Schema.isInt()).annotate({
              description: 'total number of items at the moment when the first page was requested',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
              {
                count: 3,
                items: [
                  { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943de9' },
                  { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df0' },
                  { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df1' },
                ],
                limit: 3,
                nextPageToken: 'skjfgWOF7162712JHAIW8FYBCASK!/EUQHSDkuhedf',
                total: 10,
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
