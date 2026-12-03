import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const BodyBlobSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 6291456, {
    expected: 'a string of at most 6291456 characters',
  }),
)

export type BodyBlobSchema = Schema.Schema.Type<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = Schema.Struct({
  Body: (() => {
    const M0 = BodyBlobSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type InvokeEndpointOutputSchema = Schema.Schema.Type<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = Schema.Unknown

export type InternalFailureSchema = Schema.Schema.Type<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = Schema.Unknown

export type ServiceUnavailableSchema = Schema.Schema.Type<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = Schema.Unknown

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const ModelErrorSchema = Schema.Unknown

export type ModelErrorSchema = Schema.Schema.Type<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = Schema.Unknown

export type InternalDependencyExceptionSchema = Schema.Schema.Type<
  typeof InternalDependencyExceptionSchema
>

export const ModelNotReadyExceptionSchema = Schema.Unknown

export type ModelNotReadyExceptionSchema = Schema.Schema.Type<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = Schema.String.check(
  Schema.isPattern(/\p{ASCII}*/u),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type HeaderSchema = Schema.Schema.Type<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = Schema.Struct({
  InferenceId: Schema.optionalKey(
    (() => {
      const M0 = HeaderSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type InvokeEndpointAsyncOutputSchema = Schema.Schema.Type<
  typeof InvokeEndpointAsyncOutputSchema
>

export const CustomAttributesHeaderSchema = Schema.String.check(
  Schema.isPattern(/\p{ASCII}*/u),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type CustomAttributesHeaderSchema = Schema.Schema.Type<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type EnableExplanationsHeaderSchema = Schema.Schema.Type<
  typeof EnableExplanationsHeaderSchema
>

export const EndpointNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type EndpointNameSchema = Schema.Schema.Type<typeof EndpointNameSchema>

export const InferenceIdSchema = Schema.String.check(
  Schema.isPattern(/\A\S[\p{Print}]*\z/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type InferenceIdSchema = Schema.Schema.Type<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = Schema.String.check(
  Schema.isPattern(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type InputLocationHeaderSchema = Schema.Schema.Type<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(3600),
)

export type InvocationTimeoutSecondsHeaderSchema = Schema.Schema.Type<
  typeof InvocationTimeoutSecondsHeaderSchema
>

export const RequestTTLSecondsHeaderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(21600),
)

export type RequestTTLSecondsHeaderSchema = Schema.Schema.Type<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = Schema.Struct({})

export type InvokeEndpointAsyncInputSchema = Schema.Schema.Type<
  typeof InvokeEndpointAsyncInputSchema
>

export const TargetModelHeaderSchema = Schema.String.check(
  Schema.isPattern(/\A\S[\p{Print}]*\z/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type TargetModelHeaderSchema = Schema.Schema.Type<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type TargetVariantHeaderSchema = Schema.Schema.Type<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  Schema.makeFilter((input) => [...input].length <= 63, {
    expected: 'a string of at most 63 characters',
  }),
)

export type TargetContainerHostnameHeaderSchema = Schema.Schema.Type<
  typeof TargetContainerHostnameHeaderSchema
>

export const InvokeEndpointInputSchema = Schema.Struct({
  Body: (() => {
    const M0 = BodyBlobSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type InvokeEndpointInputSchema = Schema.Schema.Type<typeof InvokeEndpointInputSchema>
