import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AcceptInputDeviceTransferResponseSchema,
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BatchDeleteResponseSchema,
  BatchStartResponseSchema,
  BatchStopResponseSchema,
  BatchUpdateScheduleResponseSchema,
  BlackoutSlateSchema,
  CancelInputDeviceTransferResponseSchema,
  CdiInputResolutionSchema,
  ClaimDeviceResponseSchema,
  CreateChannelResponseSchema,
  CreateInputResponseSchema,
  CreateInputSecurityGroupResponseSchema,
  CreateMultiplexProgramResponseSchema,
  CreateMultiplexResponseSchema,
  CreatePartnerInputResponseSchema,
  DeleteChannelResponseSchema,
  DeleteInputResponseSchema,
  DeleteInputSecurityGroupResponseSchema,
  DeleteMultiplexProgramResponseSchema,
  DeleteMultiplexResponseSchema,
  DeleteReservationResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeChannelResponseSchema,
  DescribeInputDeviceResponseSchema,
  DescribeInputDeviceThumbnailResponseSchema,
  DescribeInputResponseSchema,
  DescribeInputSecurityGroupResponseSchema,
  DescribeMultiplexProgramResponseSchema,
  DescribeMultiplexResponseSchema,
  DescribeOfferingResponseSchema,
  DescribeReservationResponseSchema,
  DescribeScheduleResponseSchema,
  FeatureActivationsSchema,
  GlobalConfigurationSchema,
  InputAttachmentSchema,
  InputCodecSchema,
  InputDestinationRequestSchema,
  InputDeviceConfiguredInputSchema,
  InputDeviceRequestSchema,
  InputDeviceSettingsSchema,
  InputMaximumBitrateSchema,
  InputResolutionSchema,
  InputSourceRequestSchema,
  InputWhitelistRuleCidrSchema,
  IntegerMin0Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin1Schema,
  IntegerMin800Max3000Schema,
  IntegerSchema,
  ListChannelsResponseSchema,
  ListInputDeviceTransfersResponseSchema,
  ListInputDevicesResponseSchema,
  ListInputSecurityGroupsResponseSchema,
  ListInputsResponseSchema,
  ListMultiplexProgramsResponseSchema,
  ListMultiplexesResponseSchema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionSchema,
  ListOfOutputGroupSchema,
  ListOfScheduleActionSchema,
  ListOfStringSchema,
  ListOfVideoDescriptionSchema,
  ListOfferingsResponseSchema,
  ListReservationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MaintenanceDaySchema,
  MediaConnectFlowRequestSchema,
  MotionGraphicsConfigurationSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  NielsenConfigurationSchema,
  OutputDestinationSchema,
  PreferredChannelPipelineSchema,
  PurchaseOfferingResponseSchema,
  RebootInputDeviceResponseSchema,
  RejectInputDeviceTransferResponseSchema,
  ReservationAutomaticRenewalSchema,
  StartChannelResponseSchema,
  StartInputDeviceMaintenanceWindowResponseSchema,
  StartMultiplexResponseSchema,
  StopChannelResponseSchema,
  StopMultiplexResponseSchema,
  StringPattern010920300Schema,
  StringSchema,
  TimecodeConfigSchema,
  TransferInputDeviceResponseSchema,
  UpdateChannelClassResponseSchema,
  UpdateChannelResponseSchema,
  UpdateInputDeviceResponseSchema,
  UpdateInputResponseSchema,
  UpdateInputSecurityGroupResponseSchema,
  UpdateMultiplexProgramResponseSchema,
  UpdateMultiplexResponseSchema,
  UpdateReservationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const prodRouter = t.router({
  postProdInputDevicesInputDeviceIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcceptInputDeviceTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          inputIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          inputSecurityGroupIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          multiplexIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          multiplexIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchStartResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          multiplexIds: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchStopResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeScheduleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          creates: Schema.optionalKey(
            Schema.Struct({
              ScheduleActions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfScheduleActionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of schedule actions to create.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'A list of schedule actions to create (in a request) or that have been created (in a response).',
            }),
          ),
          deletes: Schema.optionalKey(
            Schema.Struct({
              ActionNames: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of schedule actions to delete.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'A list of schedule actions to delete.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelInputDeviceTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdClaimDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cdiInputSpecification: Schema.optionalKey(
            Schema.Struct({
              Resolution: Schema.optionalKey(
                (() => {
                  const M0 = CdiInputResolutionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Maximum CDI input resolution',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Placeholder documentation for CdiInputSpecification' }),
          ),
          channelClass: Schema.optionalKey(
            Schema.Literals(['STANDARD', 'SINGLE_PIPELINE']).annotate({
              description:
                'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
            }),
          ),
          destinations: Schema.optionalKey(
            Schema.Array(OutputDestinationSchema).annotate({
              description: 'Placeholder documentation for __listOfOutputDestination',
            }),
          ),
          encoderSettings: Schema.optionalKey(
            Schema.Struct({
              AudioDescriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfAudioDescriptionSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AvailBlanking: Schema.optionalKey(
                (() => {
                  const M0 = AvailBlankingSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for ad avail blanking.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AvailConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = AvailConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              BlackoutSlate: Schema.optionalKey(
                (() => {
                  const M0 = BlackoutSlateSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for blackout slate.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              CaptionDescriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfCaptionDescriptionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for caption decriptions',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              FeatureActivations: Schema.optionalKey(
                (() => {
                  const M0 = FeatureActivationsSchema
                  const M1 = Schema.Unknown.annotate({ description: 'Feature Activations' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              GlobalConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = GlobalConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Configuration settings that apply to the event as a whole.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MotionGraphicsConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = MotionGraphicsConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for motion graphics.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              NielsenConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = NielsenConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Nielsen configuration settings.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              OutputGroups: Schema.optionalKey(
                (() => {
                  const M0 = ListOfOutputGroupSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              TimecodeConfig: Schema.optionalKey(
                (() => {
                  const M0 = TimecodeConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              VideoDescriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfVideoDescriptionSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Encoder Settings' }),
          ),
          inputAttachments: Schema.optionalKey(
            Schema.Array(InputAttachmentSchema).annotate({
              description: 'Placeholder documentation for __listOfInputAttachment',
            }),
          ),
          inputSpecification: Schema.optionalKey(
            Schema.Struct({
              Codec: Schema.optionalKey(
                (() => {
                  const M0 = InputCodecSchema
                  const M1 = Schema.Unknown.annotate({ description: 'Input codec' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaximumBitrate: Schema.optionalKey(
                (() => {
                  const M0 = InputMaximumBitrateSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Maximum input bitrate, categorized coarsely',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Resolution: Schema.optionalKey(
                (() => {
                  const M0 = InputResolutionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Input resolution, categorized coarsely',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Placeholder documentation for InputSpecification' }),
          ),
          logLevel: Schema.optionalKey(
            Schema.Literals(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']).annotate({
              description: 'The log level the user wants for their channel.',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              MaintenanceDay: Schema.optionalKey(
                (() => {
                  const M0 = MaintenanceDaySchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaintenanceStartTime: Schema.optionalKey(
                (() => {
                  const M0 = StringPattern010920300Schema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Placeholder documentation for MaintenanceCreateSettings' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          reserved: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
          vpc: Schema.optionalKey(
            Schema.Struct({
              PublicAddressAllocationIds: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SecurityGroupIds: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SubnetIds: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInputsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinations: Schema.optionalKey(
            Schema.Array(InputDestinationRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfInputDestinationRequest',
            }),
          ),
          inputDevices: Schema.optionalKey(
            Schema.Array(InputDeviceSettingsSchema).annotate({
              description: 'Placeholder documentation for __listOfInputDeviceSettings',
            }),
          ),
          inputSecurityGroups: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          mediaConnectFlows: Schema.optionalKey(
            Schema.Array(MediaConnectFlowRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(InputSourceRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfInputSourceRequest',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'UDP_PUSH',
              'RTP_PUSH',
              'RTMP_PUSH',
              'RTMP_PULL',
              'URL_PULL',
              'MP4_FILE',
              'MEDIACONNECT',
              'INPUT_DEVICE',
              'AWS_CDI',
              'TS_FILE',
            ]).annotate({
              description: 'The different types of inputs that AWS Elemental MediaLive supports.',
            }),
          ),
          vpc: Schema.optionalKey(
            Schema.Struct({
              SecurityGroupIds: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SubnetIds: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInputSecurityGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputSecurityGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
          whitelistRules: Schema.optionalKey(
            Schema.Array(InputWhitelistRuleCidrSchema).annotate({
              description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInputSecurityGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMultiplexesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          availabilityZones: Schema.Array(StringSchema).annotate({
            description: 'Placeholder documentation for __listOf__string',
          }),
          multiplexSettings: Schema.Struct({
            MaximumVideoBufferDelayMilliseconds: Schema.optionalKey(
              (() => {
                const M0 = IntegerMin800Max3000Schema
                const M1 = Schema.Unknown.annotate({
                  description: 'Maximum video buffer delay in milliseconds.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            TransportStreamBitrate: Schema.optionalKey(
              (() => {
                const M0 = IntegerMin1000000Max100000000Schema
                const M1 = Schema.Unknown.annotate({ description: 'Transport stream bit rate.' })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            TransportStreamId: Schema.optionalKey(
              (() => {
                const M0 = IntegerMin0Max65535Schema
                const M1 = Schema.Unknown.annotate({ description: 'Transport stream ID.' })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            TransportStreamReservedBitrate: Schema.optionalKey(
              (() => {
                const M0 = IntegerMin0Max100000000Schema
                const M1 = Schema.Unknown.annotate({
                  description: 'Transport stream reserved bit rate.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({ description: 'Contains configuration for a Multiplex event' }),
          name: Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          requestId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMultiplexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMultiplexProgramsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          multiplexProgramSettings: Schema.Struct({
            PreferredChannelPipeline: Schema.optionalKey(
              (() => {
                const M0 = PreferredChannelPipelineSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Indicates which pipeline is preferred by the multiplex for program ingest.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            ProgramNumber: Schema.optionalKey(
              (() => {
                const M0 = IntegerMin0Max65535Schema
                const M1 = Schema.Unknown.annotate({ description: 'Unique program number.' })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            ServiceDescriptor: Schema.optionalKey(
              (() => {
                const M0 = MultiplexProgramServiceDescriptorSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Transport stream service descriptor configuration for the Multiplex program.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            VideoSettings: Schema.optionalKey(
              (() => {
                const M0 = MultiplexVideoSettingsSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Program video settings configuration.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({ description: 'Multiplex Program settings configuration.' }),
          programName: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          requestId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMultiplexProgramResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputsInputIdPartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePartnerInputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdTagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resource-arn': Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdTagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resource-arn': Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          cdiInputSpecification: Schema.optionalKey(
            Schema.Struct({
              Resolution: Schema.optionalKey(
                (() => {
                  const M0 = CdiInputResolutionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Maximum CDI input resolution',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Placeholder documentation for CdiInputSpecification' }),
          ),
          destinations: Schema.optionalKey(
            Schema.Array(OutputDestinationSchema).annotate({
              description: 'Placeholder documentation for __listOfOutputDestination',
            }),
          ),
          encoderSettings: Schema.optionalKey(
            Schema.Struct({
              AudioDescriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfAudioDescriptionSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AvailBlanking: Schema.optionalKey(
                (() => {
                  const M0 = AvailBlankingSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for ad avail blanking.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AvailConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = AvailConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Event-wide configuration settings for ad avail insertion.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              BlackoutSlate: Schema.optionalKey(
                (() => {
                  const M0 = BlackoutSlateSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for blackout slate.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              CaptionDescriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfCaptionDescriptionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for caption decriptions',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              FeatureActivations: Schema.optionalKey(
                (() => {
                  const M0 = FeatureActivationsSchema
                  const M1 = Schema.Unknown.annotate({ description: 'Feature Activations' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              GlobalConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = GlobalConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Configuration settings that apply to the event as a whole.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MotionGraphicsConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = MotionGraphicsConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Settings for motion graphics.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              NielsenConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = NielsenConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Nielsen configuration settings.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              OutputGroups: Schema.optionalKey(
                (() => {
                  const M0 = ListOfOutputGroupSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              TimecodeConfig: Schema.optionalKey(
                (() => {
                  const M0 = TimecodeConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              VideoDescriptions: Schema.optionalKey(
                (() => {
                  const M0 = ListOfVideoDescriptionSchema
                  const M1 = Schema.Unknown
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Encoder Settings' }),
          ),
          inputAttachments: Schema.optionalKey(
            Schema.Array(InputAttachmentSchema).annotate({
              description: 'Placeholder documentation for __listOfInputAttachment',
            }),
          ),
          inputSpecification: Schema.optionalKey(
            Schema.Struct({
              Codec: Schema.optionalKey(
                (() => {
                  const M0 = InputCodecSchema
                  const M1 = Schema.Unknown.annotate({ description: 'Input codec' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaximumBitrate: Schema.optionalKey(
                (() => {
                  const M0 = InputMaximumBitrateSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Maximum input bitrate, categorized coarsely',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              Resolution: Schema.optionalKey(
                (() => {
                  const M0 = InputResolutionSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Input resolution, categorized coarsely',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Placeholder documentation for InputSpecification' }),
          ),
          logLevel: Schema.optionalKey(
            Schema.Literals(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']).annotate({
              description: 'The log level the user wants for their channel.',
            }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              MaintenanceDay: Schema.optionalKey(
                (() => {
                  const M0 = MaintenanceDaySchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaintenanceScheduledDate: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaintenanceStartTime: Schema.optionalKey(
                (() => {
                  const M0 = StringPattern010920300Schema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Placeholder documentation for MaintenanceUpdateSettings' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputsInputId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeInputResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputsInputId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          destinations: Schema.optionalKey(
            Schema.Array(InputDestinationRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfInputDestinationRequest',
            }),
          ),
          inputDevices: Schema.optionalKey(
            Schema.Array(InputDeviceRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfInputDeviceRequest',
            }),
          ),
          inputSecurityGroups: Schema.optionalKey(
            Schema.Array(StringSchema).annotate({
              description: 'Placeholder documentation for __listOf__string',
            }),
          ),
          mediaConnectFlows: Schema.optionalKey(
            Schema.Array(MediaConnectFlowRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfMediaConnectFlowRequest',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          roleArn: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          sources: Schema.optionalKey(
            Schema.Array(InputSourceRequestSchema).annotate({
              description: 'Placeholder documentation for __listOfInputSourceRequest',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputsInputId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputSecurityGroupId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeInputSecurityGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputSecurityGroupId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
          whitelistRules: Schema.optionalKey(
            Schema.Array(InputWhitelistRuleCidrSchema).annotate({
              description: 'Placeholder documentation for __listOfInputWhitelistRuleCidr',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInputSecurityGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputSecurityGroupId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInputSecurityGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeMultiplexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          multiplexSettings: Schema.optionalKey(
            Schema.Struct({
              MaximumVideoBufferDelayMilliseconds: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin800Max3000Schema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Maximum video buffer delay in milliseconds.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              TransportStreamBitrate: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin1000000Max100000000Schema
                  const M1 = Schema.Unknown.annotate({ description: 'Transport stream bit rate.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              TransportStreamId: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin0Max65535Schema
                  const M1 = Schema.Unknown.annotate({ description: 'Transport stream ID.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              TransportStreamReservedBitrate: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin0Max100000000Schema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Transport stream reserved bit rate.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Contains configuration for a Multiplex event' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMultiplexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMultiplexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          programName: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeMultiplexProgramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          programName: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          multiplexProgramSettings: Schema.optionalKey(
            Schema.Struct({
              PreferredChannelPipeline: Schema.optionalKey(
                (() => {
                  const M0 = PreferredChannelPipelineSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ProgramNumber: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin0Max65535Schema
                  const M1 = Schema.Unknown.annotate({ description: 'Unique program number.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ServiceDescriptor: Schema.optionalKey(
                (() => {
                  const M0 = MultiplexProgramServiceDescriptorSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Transport stream service descriptor configuration for the Multiplex program.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              VideoSettings: Schema.optionalKey(
                (() => {
                  const M0 = MultiplexVideoSettingsSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Program video settings configuration.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Multiplex Program settings configuration.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMultiplexProgramResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          programName: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMultiplexProgramResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservationsReservationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reservationId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeReservationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdReservationsReservationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reservationId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          renewalSettings: Schema.optionalKey(
            Schema.Struct({
              AutomaticRenewal: Schema.optionalKey(
                (() => {
                  const M0 = ReservationAutomaticRenewalSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Automatic renewal status for the reservation',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              RenewalCount: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin1Schema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Count for the reservation renewal',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The Renewal settings for Reservations' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateReservationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdReservationsReservationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reservationId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteReservationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdTagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resource-arn': Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          tagKeys: Schema.Array(StringSchema).annotate({
            description: 'Placeholder documentation for __listOf__string',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeInputDeviceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputDevicesInputDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          hdDeviceSettings: Schema.optionalKey(
            Schema.Struct({
              ConfiguredInput: Schema.optionalKey(
                (() => {
                  const M0 = InputDeviceConfiguredInputSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaxBitrate: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              LatencyMs: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Configurable settings for the input device.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          uhdDeviceSettings: Schema.optionalKey(
            Schema.Struct({
              ConfiguredInput: Schema.optionalKey(
                (() => {
                  const M0 = InputDeviceConfiguredInputSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MaxBitrate: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              LatencyMs: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description: "The Link device's buffer size (latency) in milliseconds (ms).",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Configurable settings for the input device.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInputDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceIdThumbnailDataAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeInputDeviceThumbnailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferingsOfferingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeOfferingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDeviceTransfersTransferType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          transferType: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInputDeviceTransfersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInputDevicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          channelConfiguration: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          codec: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          maximumBitrate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          maximumFramerate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          resolution: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          specialFeature: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          videoQuality: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOfferingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          codec: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ description: 'Placeholder documentation for MaxResults' }),
          ),
          maximumBitrate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          maximumFramerate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          resolution: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          specialFeature: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          videoQuality: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReservationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdOfferingsOfferingIdPurchase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offeringId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'Placeholder documentation for __integerMin1',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          renewalSettings: Schema.optionalKey(
            Schema.Struct({
              AutomaticRenewal: Schema.optionalKey(
                (() => {
                  const M0 = ReservationAutomaticRenewalSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Automatic renewal status for the reservation',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              RenewalCount: Schema.optionalKey(
                (() => {
                  const M0 = IntegerMin1Schema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Count for the reservation renewal',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The Renewal settings for Reservations' }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          start: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'Placeholder documentation for Tags',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseOfferingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReboot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          force: Schema.optionalKey(
            Schema.Literals(['NO', 'YES']).annotate({
              description: 'Whether or not to force reboot the input device.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RebootInputDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RejectInputDeviceTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartInputDeviceMaintenanceWindowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartMultiplexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          multiplexId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StopMultiplexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputDeviceId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          targetCustomerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          targetRegion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
          transferMessage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Placeholder documentation for __string' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferInputDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdChannelClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channelId: Schema.String.annotate({
            description: 'Placeholder documentation for __string',
          }),
          channelClass: Schema.Literals(['STANDARD', 'SINGLE_PIPELINE']).annotate({
            description:
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          }),
          destinations: Schema.optionalKey(
            Schema.Array(OutputDestinationSchema).annotate({
              description: 'Placeholder documentation for __listOfOutputDestination',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelClassResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
