import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  postHardwareActionsDeviceIdCollectNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Number.check(Schema.isInt32()),
          monitorClass: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRediscover: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.Number.check(Schema.isInt32()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdReinitialize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Number.check(Schema.isInt32()),
          resetAlertActions: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetAlertAfterNTimes: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetDebugMode: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetDiscoveryAndPollingIntervals: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
              jsonSchemaExamples: [1],
            }),
          ),
          resetJavaSettings: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetOtherAlertSettings: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetRemovedPausedObjectList: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description:
                'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetReportSettings: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description: 'When set to <em>1</em>, clears the report schedule.',
              jsonSchemaExamples: [1],
            }),
          ),
          resetThresholds: Schema.optionalKey(
            Schema.Literals([0, 1]).annotate({
              description: 'When set to <em>1</em>, resets all thresholds.',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Number.check(Schema.isInt32()),
          monitorClass: Schema.String,
          monitorSid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdResetErrorCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Number.check(Schema.isInt32()),
          monitorClass: Schema.String,
          monitorSid: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplicationsApplicationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDeviceMonitorsDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          groupId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesSummary: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHardwareDevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgentDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.Number.check(Schema.isInt32()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdParameterHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Number.check(Schema.isInt32()),
          parameterName: Schema.String,
          monitorType: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          monitorSid: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareEnergyUsageDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.Number.check(Schema.isInt32()),
          rollPeriod: Schema.Literals([
            'ONE_DAY',
            'ONE_WEEK',
            'ONE_MONTH',
            'SIX_MONTHS',
            'ONE_YEAR',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ONE_DAY'))),
          basis: Schema.Literals(['MONTHLY', 'DAILY', 'HOURLY']).pipe(
            Schema.withDecodingDefault(Effect.succeed('HOURLY')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHardwareGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String,
          co2Emission: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
              jsonSchemaExamples: [0.3],
            }),
          ),
          energyCost: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Updates the electricity rate (unit: $/kWh).',
              jsonSchemaExamples: [0.3],
            }),
          ),
          groupNameFilter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
              jsonSchemaExamples: ['Group [0-9]+'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHeatingMarginDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          covered: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          groupId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareSearchDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerms: Schema.String,
          groupId: Schema.optionalKey(Schema.String),
          applicationId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
