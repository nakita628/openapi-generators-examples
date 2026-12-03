import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  DbaasDatadogTagSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  EnumDatadogSiteSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointDatadogRouter = t.router({
  postDbaasExternalEndpointDatadogName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          settings: Schema.optionalKey(
            Schema.Struct({
              'datadog-api-key': Schema.String.check(
                Schema.isPattern(/^[A-Za-z0-9]{1,256}$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({ description: 'Datadog API key' }),
              site: EnumDatadogSiteSchema.annotate({
                description: 'Datadog intake site. Defaults to datadoghq.com',
              }),
              'datadog-tags': Schema.optionalKey(
                Schema.Array(DbaasDatadogTagSchema).annotate({
                  description: 'Custom tags provided by user',
                }),
              ),
              'disable-consumer-stats': Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
                }),
              ),
              'kafka-consumer-check-instances': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(100n),
                  )
                  .annotate({
                    description:
                      'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
                  }),
              ),
              'kafka-consumer-stats-timeout': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(2n),
                    Schema.isLessThanOrEqualToBigInt(300n),
                  )
                  .annotate({
                    description:
                      'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
                  }),
              ),
              'max-partition-contexts': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(200n),
                    Schema.isLessThanOrEqualToBigInt(200000n),
                  )
                  .annotate({
                    description:
                      'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
                  }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasExternalEndpointDatadogOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'endpoint-id': Schema.String.check(Schema.isUUID()),
          settings: Schema.optionalKey(
            Schema.Struct({
              'datadog-api-key': Schema.String.check(
                Schema.isPattern(/^[A-Za-z0-9]{1,256}$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ).annotate({ description: 'Datadog API key' }),
              site: Schema.optionalKey(
                EnumDatadogSiteSchema.annotate({
                  description: 'Datadog intake site. Defaults to datadoghq.com',
                }),
              ),
              'datadog-tags': Schema.optionalKey(
                Schema.Array(DbaasDatadogTagSchema).annotate({
                  description: 'Custom tags provided by user',
                }),
              ),
              'disable-consumer-stats': Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
                }),
              ),
              'kafka-consumer-check-instances': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(100n),
                  )
                  .annotate({
                    description:
                      'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
                  }),
              ),
              'kafka-consumer-stats-timeout': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(2n),
                    Schema.isLessThanOrEqualToBigInt(300n),
                  )
                  .annotate({
                    description:
                      'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
                  }),
              ),
              'max-partition-contexts': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(200n),
                    Schema.isLessThanOrEqualToBigInt(200000n),
                  )
                  .annotate({
                    description:
                      'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
                  }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
