import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const bulkjobsRouter = t.router({
  getBulkjobsV4DeviceUploads: t.procedure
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
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          type: Schema.optionalKey(
            Schema.Literals(['create', 'delete']).annotate({
              description: 'Type of bulk job (either `create` or `delete`)',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'pending',
                'ongoing',
                'completed',
                'failed',
                'cancelled',
                'acknowledged',
              ]).annotate({ description: 'Status of the bulk upload.' }),
              Schema.Array(
                Schema.Literals([
                  'pending',
                  'ongoing',
                  'completed',
                  'failed',
                  'cancelled',
                  'acknowledged',
                ]).annotate({ description: 'Status of the bulk upload.' }),
              ),
            ]),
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
                  jobId: Schema.String.check(
                    Schema.isPattern(
                      /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Bulk upload job ID' }),
                  status: Schema.Literals([
                    'pending',
                    'ongoing',
                    'completed',
                    'failed',
                    'cancelled',
                    'acknowledged',
                  ]).annotate({ description: 'Status of the bulk upload.' }),
                  type: Schema.optionalKey(
                    Schema.Literals(['create', 'delete']).annotate({
                      description: 'Type of bulk job (either `create` or `delete`)',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['jobId', 'status', 'type'].includes(key)),
                ),
              ),
            ),
            limit: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['count', 'items', 'limit', 'nextPageToken'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkjobsV4DeviceUploads: t.procedure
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
          fileName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'The name of the upload file.' }),
          ),
          body: Schema.Union([
            Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    areaBased: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    }),
                    distanceM: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    geofences: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'Geofence ID',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Geofence IDs to be associated with the device' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'The name of the device. Must be unique within a project.',
                    }),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'An ID of a rule or a sensor rule',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({
                          description: 'Rule or sensor rule IDs to be associated with the device',
                        }),
                    ),
                    sampleMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to send sample results in milliseconds',
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Arbitrary tag to be assigned to the device',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'areaBased',
                        'distanceM',
                        'geofences',
                        'name',
                        'rules',
                        'sampleMs',
                        'sendMs',
                        'tags',
                        'type',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    areaBased: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    }),
                    deviceId: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Device ID of a provisioned device' }),
                    distanceM: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    geofences: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'Geofence ID',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Geofence IDs to be associated with the device' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'The name of the device. Must be unique within a project.',
                    }),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'An ID of a rule or a sensor rule',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({
                          description: 'Rule or sensor rule IDs to be associated with the device',
                        }),
                    ),
                    sampleMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to send sample results in milliseconds',
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Arbitrary tag to be assigned to the device',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'areaBased',
                        'deviceId',
                        'distanceM',
                        'geofences',
                        'name',
                        'rules',
                        'sampleMs',
                        'sendMs',
                        'tags',
                        'type',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    areaBased: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    }),
                    distanceM: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    externalId: Schema.String.check(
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
                    geofences: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'Geofence ID',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Geofence IDs to be associated with the device' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'The name of the device. Must be unique within a project.',
                    }),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'An ID of a rule or a sensor rule',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({
                          description: 'Rule or sensor rule IDs to be associated with the device',
                        }),
                    ),
                    sampleMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to send sample results in milliseconds',
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Arbitrary tag to be assigned to the device',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'areaBased',
                        'distanceM',
                        'externalId',
                        'geofences',
                        'name',
                        'rules',
                        'sampleMs',
                        'sendMs',
                        'tags',
                        'type',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    areaBased: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                    }),
                    connectorId: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Identifier of the connector.' }),
                    distanceM: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      }),
                    ),
                    externalDeviceId: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Identifier of the device on the external cloud.' }),
                    geofences: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'Geofence ID',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Geofence IDs to be associated with the device' }),
                    ),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'The name of the device. Must be unique within a project.',
                    }),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'An ID of a rule or a sensor rule',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({
                          description: 'Rule or sensor rule IDs to be associated with the device',
                        }),
                    ),
                    sampleMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to sample signals in milliseconds',
                      }),
                    ),
                    sendMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'The rate at which to send sample results in milliseconds',
                      }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Arbitrary tag to be assigned to the device',
                        }),
                      )
                        .check(Schema.isMaxLength(10))
                        .annotate({ description: 'Arbitrary tags to be assigned to the device' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 50, {
                          expected: 'a string of at most 50 characters',
                        }),
                      ).annotate({
                        description:
                          'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'areaBased',
                        'connectorId',
                        'distanceM',
                        'externalDeviceId',
                        'geofences',
                        'name',
                        'rules',
                        'sampleMs',
                        'sendMs',
                        'tags',
                        'type',
                      ].includes(key),
                    ),
                  ),
                ),
              ]),
            ),
            Schema.Array(
              Schema.Union([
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
                        'This is a unique ID associated with the device data in HERE Tracking.',
                    }),
                    unclaimOnly: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['trackingId', 'unclaimOnly'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    externalId: Schema.String.check(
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
                    unclaimOnly: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['externalId', 'unclaimOnly'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    connectorId: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Identifier of the connector.' }),
                    externalDeviceId: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Identifier of the device on the external cloud.' }),
                    removeFromConnectorOnly: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                    }),
                    unclaimOnly: Schema.Boolean.pipe(
                      Schema.withDecodingDefault(Effect.succeed(false)),
                    ).annotate({
                      description:
                        'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'connectorId',
                        'externalDeviceId',
                        'removeFromConnectorOnly',
                        'unclaimOnly',
                      ].includes(key),
                    ),
                  ),
                ),
              ]),
            ),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            jobId: Schema.String.check(
              Schema.isPattern(
                /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Bulk upload job ID' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['jobId'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBulkjobsV4DeviceUploadsJobId: t.procedure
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
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
          action: Schema.Literals(['cancel', 'acknowledge']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.optionalKey(
              Schema.Literals([
                'pending',
                'ongoing',
                'completed',
                'failed',
                'cancelled',
                'acknowledged',
              ]).annotate({ description: 'Status of the bulk upload.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdResults: t.procedure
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
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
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
                  connectorId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Identifier of the connector.' }),
                  ),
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
                  deviceSecret: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                    }),
                  ),
                  errors: Schema.optionalKey(
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Error code',
                            }),
                          ),
                          details: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Error details' }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Error description' }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['code', 'details', 'message'].includes(key),
                          ),
                        ),
                      ),
                    ),
                  ),
                  externalDeviceId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Identifier of the device on the external cloud.' }),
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
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'The name of the device. Must be unique within a project.',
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
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'connectorId',
                      'deviceId',
                      'deviceSecret',
                      'errors',
                      'externalDeviceId',
                      'externalId',
                      'name',
                      'trackingId',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            limit: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
            ),
            status: Schema.Literals([
              'pending',
              'ongoing',
              'completed',
              'failed',
              'cancelled',
              'acknowledged',
            ]).annotate({ description: 'Status of the bulk upload.' }),
            type: Schema.optionalKey(
              Schema.Literals(['create', 'delete']).annotate({
                description: 'Type of bulk job (either `create` or `delete`)',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['count', 'items', 'limit', 'nextPageToken', 'status', 'type'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4DeviceUploadsJobIdStatus: t.procedure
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
          jobId: Schema.String.check(
            Schema.isPattern(
              /^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Bulk upload job ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            failed: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of devices for which all planned upload operations failed.',
            }),
            fileName: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'The name of the upload file.' }),
            ),
            partiallySucceeded: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of devices for which some upload operations succeeded.',
            }),
            pending: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of devices that are still waiting upload operations to be done.',
            }),
            progress: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'The percentage of the job that was completed at the time of the request.',
            }),
            status: Schema.Literals([
              'pending',
              'ongoing',
              'completed',
              'failed',
              'cancelled',
              'acknowledged',
            ]).annotate({ description: 'Status of the bulk upload.' }),
            succeeded: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of devices for which all planned upload operations succeeded.',
            }),
            total: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of devices to be uploaded in this job.',
            }),
            type: Schema.optionalKey(
              Schema.Literals(['create', 'delete']).annotate({
                description: 'Type of bulk job (either `create` or `delete`)',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'failed',
                'fileName',
                'partiallySucceeded',
                'pending',
                'progress',
                'status',
                'succeeded',
                'total',
                'type',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkjobsV4Health: t.procedure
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
  getBulkjobsV4Version: t.procedure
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
})
