import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  GetEventConfigurationByResourceTypesResponseSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypesRouter = t.router({
  getEventConfigurationsResourceTypes: t.procedure
    .output(Schema.toStandardSchemaV1(GetEventConfigurationByResourceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventConfigurationsResourceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeviceRegistrationState: Schema.optionalKey(
            Schema.Struct({
              Sidewalk: Schema.optionalKey(
                (() => {
                  const M0 = SidewalkResourceTypeEventConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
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
                'Device registration state resource type event configuration object for enabling or disabling topic.',
            }),
          ),
          Proximity: Schema.optionalKey(
            Schema.Struct({
              Sidewalk: Schema.optionalKey(
                (() => {
                  const M0 = SidewalkResourceTypeEventConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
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
                'Proximity resource type event configuration object for enabling or disabling topic.',
            }),
          ),
          Join: Schema.optionalKey(
            Schema.Struct({
              LoRaWAN: Schema.optionalKey(
                (() => {
                  const M0 = LoRaWANJoinResourceTypeEventConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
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
                'Join resource type event configuration object for enabling or disabling topic.',
            }),
          ),
          ConnectionStatus: Schema.optionalKey(
            Schema.Struct({
              LoRaWAN: Schema.optionalKey(
                (() => {
                  const M0 = LoRaWANConnectionStatusResourceTypeEventConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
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
                'Connection status resource type event configuration object for enabling or disabling topic.',
            }),
          ),
          MessageDeliveryStatus: Schema.optionalKey(
            Schema.Struct({
              Sidewalk: Schema.optionalKey(SidewalkResourceTypeEventConfigurationSchema),
            }).annotate({
              description:
                'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateEventConfigurationByResourceTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
