import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  DbaasExternalEndpointRsyslogOutputSchema,
  EnumRsyslogFormatSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointRsyslogRouter = t.router({
  postDbaasExternalEndpointRsyslogName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          settings: Schema.optionalKey(
            Schema.Struct({
              format: EnumRsyslogFormatSchema.annotate({ description: 'Message format' }),
              key: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 16384, {
                    expected: 'a string of at most 16384 characters',
                  }),
                ).annotate({ description: 'PEM encoded client key' }),
              ),
              logline: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[ -~\t]+$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ).annotate({ description: 'Custom syslog message format' }),
              ),
              server: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 4, {
                  expected: 'a string of at least 4 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Rsyslog server IP address or hostname' }),
              ca: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 16384, {
                    expected: 'a string of at most 16384 characters',
                  }),
                ).annotate({ description: 'PEM encoded CA certificate' }),
              ),
              cert: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 16384, {
                    expected: 'a string of at most 16384 characters',
                  }),
                ).annotate({ description: 'PEM encoded client certificate' }),
              ),
              tls: Schema.Boolean.annotate({ description: 'Require TLS' }),
              port: Schema.Union([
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
                  Schema.isLessThanOrEqualToBigInt(65535n),
                )
                .annotate({ description: 'Rsyslog server port' }),
              sd: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({ description: 'Structured data block for log message' }),
              ),
              'max-message-size': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(2048n),
                    Schema.isLessThanOrEqualToBigInt(2147483647n),
                  )
                  .annotate({ description: 'Rsyslog max message size' }),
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
  getDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'endpoint-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasExternalEndpointRsyslogOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'endpoint-id': Schema.String.check(Schema.isUUID()),
          settings: Schema.optionalKey(
            Schema.Struct({
              format: Schema.optionalKey(
                EnumRsyslogFormatSchema.annotate({ description: 'Message format' }),
              ),
              key: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 16384, {
                    expected: 'a string of at most 16384 characters',
                  }),
                ).annotate({ description: 'PEM encoded client key' }),
              ),
              logline: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[ -~\t]+$/),
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ).annotate({ description: 'Custom syslog message format' }),
              ),
              server: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 4, {
                    expected: 'a string of at least 4 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Rsyslog server IP address or hostname' }),
              ),
              ca: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 16384, {
                    expected: 'a string of at most 16384 characters',
                  }),
                ).annotate({ description: 'PEM encoded CA certificate' }),
              ),
              cert: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 16384, {
                    expected: 'a string of at most 16384 characters',
                  }),
                ).annotate({ description: 'PEM encoded client certificate' }),
              ),
              tls: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Require TLS' })),
              port: Schema.optionalKey(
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
                    Schema.isLessThanOrEqualToBigInt(65535n),
                  )
                  .annotate({ description: 'Rsyslog server port' }),
              ),
              sd: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1024, {
                    expected: 'a string of at most 1024 characters',
                  }),
                ).annotate({ description: 'Structured data block for log message' }),
              ),
              'max-message-size': Schema.optionalKey(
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
                    Schema.isGreaterThanOrEqualToBigInt(2048n),
                    Schema.isLessThanOrEqualToBigInt(2147483647n),
                  )
                  .annotate({ description: 'Rsyslog max message size' }),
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
  deleteDbaasExternalEndpointRsyslogEndpointId: t.procedure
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
