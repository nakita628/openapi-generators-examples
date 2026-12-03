import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  GetPositionConfigurationResponseSchema,
  ListPositionConfigurationsResponseSchema,
  PutPositionConfigurationResponseSchema,
  SemtechGnssConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const positionConfigurationsRouter = t.router({
  getPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.isPattern(
              /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
            ),
          ),
          resourceType: Schema.Literals(['WirelessDevice', 'WirelessGateway']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPositionConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String.check(
            Schema.isPattern(
              /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
            ),
          ),
          resourceType: Schema.Literals(['WirelessDevice', 'WirelessGateway']),
          Solvers: Schema.optionalKey(
            Schema.Struct({
              SemtechGnss: Schema.optionalKey(
                (() => {
                  const M0 = SemtechGnssConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Semtech GNSS solver configuration object.',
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
            }).annotate({ description: 'The wrapper for position solver configurations.' }),
          ),
          Destination: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9-_]+/),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutPositionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPositionConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceType: Schema.optionalKey(Schema.Literals(['WirelessDevice', 'WirelessGateway'])),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            ).annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPositionConfigurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
