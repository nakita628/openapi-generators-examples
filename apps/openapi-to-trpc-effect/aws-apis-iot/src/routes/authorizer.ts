import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CreateAuthorizerResponseSchema,
  DeleteAuthorizerResponseSchema,
  DescribeAuthorizerResponseSchema,
  HttpHeadersSchema,
  HttpQueryStringSchema,
  KeyValueSchema,
  MqttClientIdSchema,
  MqttPasswordSchema,
  MqttUsernameSchema,
  ServerNameSchema,
  TagSchema,
  TestInvokeAuthorizerResponseSchema,
  UpdateAuthorizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authorizerRouter = t.router({
  getAuthorizerAuthorizerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizerName: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAuthorizerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthorizerAuthorizerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizerName: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          authorizerFunctionArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: "The ARN of the authorizer's Lambda function." }),
          ),
          tokenKeyName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The key used to extract the token from the HTTP headers. ',
            }),
          ),
          tokenSigningPublicKeys: Schema.optionalKey(
            Schema.Record(Schema.String, KeyValueSchema).annotate({
              description: 'The public keys used to verify the token signature.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
              description: 'The status of the update authorizer request.',
            }),
          ),
          enableCachingForHttp: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAuthorizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizerAuthorizerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizerName: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          authorizerFunctionArn: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: "The ARN of the authorizer's Lambda function." }),
          tokenKeyName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'The name of the token key used to extract the token from the HTTP headers.',
            }),
          ),
          tokenSigningPublicKeys: Schema.optionalKey(
            Schema.Record(Schema.String, KeyValueSchema).annotate({
              description:
                'The public keys used to verify the digital signature returned by your custom authentication service.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
              description: 'The status of the create authorizer request.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description:
                '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            }),
          ),
          signingDisabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether IoT validates the token signature in an authorization request.',
            }),
          ),
          enableCachingForHttp: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAuthorizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorizerAuthorizerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizerName: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAuthorizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizerAuthorizerNameTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizerName: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6144, {
                expected: 'a string of at most 6144 characters',
              }),
            ).annotate({
              description: 'The token returned by your custom authentication service.',
            }),
          ),
          tokenSignature: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/]+={0,2}/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2560, {
                expected: 'a string of at most 2560 characters',
              }),
            ).annotate({
              description:
                "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
            }),
          ),
          httpContext: Schema.optionalKey(
            Schema.Struct({
              headers: Schema.optionalKey(
                (() => {
                  const M0 = HttpHeadersSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The header keys and values in an HTTP authorization request.',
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
              queryString: Schema.optionalKey(
                (() => {
                  const M0 = HttpQueryStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The query string keys and values in an HTTP authorization request.',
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
              description: 'Specifies the HTTP context to use for the test authorizer request.',
            }),
          ),
          mqttContext: Schema.optionalKey(
            Schema.Struct({
              username: Schema.optionalKey(
                (() => {
                  const M0 = MqttUsernameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The value of the <code>username</code> key in an MQTT authorization request.',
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
              password: Schema.optionalKey(
                (() => {
                  const M0 = MqttPasswordSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The value of the <code>password</code> key in an MQTT authorization request.',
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
              clientId: Schema.optionalKey(
                (() => {
                  const M0 = MqttClientIdSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The value of the <code>clientId</code> key in an MQTT authorization request.',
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
              description: 'Specifies the MQTT context to use for the test authorizer request',
            }),
          ),
          tlsContext: Schema.optionalKey(
            Schema.Struct({
              serverName: Schema.optionalKey(
                (() => {
                  const M0 = ServerNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The value of the <code>serverName</code> key in a TLS authorization request.',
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
              description: 'Specifies the TLS context to use for the test authorizer request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestInvokeAuthorizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
