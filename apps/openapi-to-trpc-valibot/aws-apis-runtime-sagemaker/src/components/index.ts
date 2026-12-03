import * as v from 'valibot'

export const BodyBlobSchema = v.pipe(v.string(), v.maxCodePoints(6291456))

export type BodyBlobSchema = v.InferOutput<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = v.object({
  Body: v.intersect([
    BodyBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
      ),
    ),
  ]),
})

export type InvokeEndpointOutputSchema = v.InferOutput<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = v.any()

export type InternalFailureSchema = v.InferOutput<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = v.any()

export type ServiceUnavailableSchema = v.InferOutput<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = v.any()

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>

export const ModelErrorSchema = v.any()

export type ModelErrorSchema = v.InferOutput<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = v.any()

export type InternalDependencyExceptionSchema = v.InferOutput<
  typeof InternalDependencyExceptionSchema
>

export const ModelNotReadyExceptionSchema = v.any()

export type ModelNotReadyExceptionSchema = v.InferOutput<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = v.pipe(v.string(), v.regex(/\p{ASCII}*/u), v.maxCodePoints(1024))

export type HeaderSchema = v.InferOutput<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = v.partial(
  v.object({
    InferenceId: v.intersect([
      HeaderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
        ),
      ),
    ]),
  }),
)

export type InvokeEndpointAsyncOutputSchema = v.InferOutput<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}*/u),
  v.maxCodePoints(1024),
)

export type CustomAttributesHeaderSchema = v.InferOutput<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = v.pipe(
  v.string(),
  v.regex(/.*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type EnableExplanationsHeaderSchema = v.InferOutput<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.maxCodePoints(63),
)

export type EndpointNameSchema = v.InferOutput<typeof EndpointNameSchema>

export const InferenceIdSchema = v.pipe(
  v.string(),
  v.regex(/\A\S[\p{Print}]*\z/u),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type InferenceIdSchema = v.InferOutput<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = v.pipe(
  v.string(),
  v.regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type InputLocationHeaderSchema = v.InferOutput<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(3600),
)

export type InvocationTimeoutSecondsHeaderSchema = v.InferOutput<
  typeof InvocationTimeoutSecondsHeaderSchema
>

export const RequestTTLSecondsHeaderSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(21600),
)

export type RequestTTLSecondsHeaderSchema = v.InferOutput<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = v.partial(v.object({}))

export type InvokeEndpointAsyncInputSchema = v.InferOutput<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = v.pipe(
  v.string(),
  v.regex(/\A\S[\p{Print}]*\z/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type TargetModelHeaderSchema = v.InferOutput<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.maxCodePoints(63),
)

export type TargetVariantHeaderSchema = v.InferOutput<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/),
  v.maxCodePoints(63),
)

export type TargetContainerHostnameHeaderSchema = v.InferOutput<
  typeof TargetContainerHostnameHeaderSchema
>

export const InvokeEndpointInputSchema = v.object({
  Body: v.intersect([
    BodyBlobSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      ),
    ),
  ]),
})

export type InvokeEndpointInputSchema = v.InferOutput<typeof InvokeEndpointInputSchema>
