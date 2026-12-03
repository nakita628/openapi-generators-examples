import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const sensorsRouter = t.router({
  getSensorsV3: t.procedure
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
  postSensorsV3: t.procedure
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
          body: Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A minimum battery sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('battery').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A minimum humidity sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('humidity').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(300),
                      Schema.isLessThanOrEqualTo(1500),
                    ).annotate({
                      description:
                        'A minimum pressure sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(300),
                      Schema.isLessThanOrEqualTo(1500),
                    ).annotate({
                      description:
                        'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('pressure').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-70),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A minimum temperature sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-70),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('temperature').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                type: Schema.Literals(['attach', 'tamper']).annotate({
                  description: 'The sensor type.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                threshold: Schema.StructWithRest(
                  Schema.Struct({
                    value: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'An acceleration sensor alarm threshold value.' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['value'].includes(key)),
                  ),
                ),
                type: Schema.Literal('acceleration').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'threshold', 'type'].includes(key),
                ),
              ),
            ),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Set to `created` if the sensor rule creation was successful.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3: t.procedure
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
  getSensorsV3Health: t.procedure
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
  getSensorsV3Version: t.procedure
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
  getSensorsV3SensorRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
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
            Schema.Struct({ value: Schema.Number.annotate({ description: 'Threshold value' }) }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSensorsV3SensorRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
          body: Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A minimum battery sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('battery').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A minimum humidity sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('humidity').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(300),
                      Schema.isLessThanOrEqualTo(1500),
                    ).annotate({
                      description:
                        'A minimum pressure sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(300),
                      Schema.isLessThanOrEqualTo(1500),
                    ).annotate({
                      description:
                        'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('pressure').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                range: Schema.StructWithRest(
                  Schema.Struct({
                    begin: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-70),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A minimum temperature sensor alarm threshold value. Must be less than end.',
                    }),
                    end: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(-70),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({
                      description:
                        'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                  ),
                ),
                type: Schema.Literal('temperature').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'range', 'type'].includes(key),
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
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                type: Schema.Literals(['attach', 'tamper']).annotate({
                  description: 'The sensor type.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Sensor rule description' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Sensor rule name' }),
                ),
                threshold: Schema.StructWithRest(
                  Schema.Struct({
                    value: Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(2),
                      Schema.isLessThanOrEqualTo(100),
                    ).annotate({ description: 'An acceleration sensor alarm threshold value.' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['value'].includes(key)),
                  ),
                ),
                type: Schema.Literal('acceleration').annotate({ description: 'The sensor type.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'name', 'threshold', 'type'].includes(key),
                ),
              ),
            ),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            message: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The message text is "updated" if the sensor rule update was successful.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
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
              Schema.Struct({ value: Schema.Number.annotate({ description: 'Threshold value' }) }),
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
          }).annotate({ description: 'Response body contains a single sensor rule object' }).fields,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3SensorRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
