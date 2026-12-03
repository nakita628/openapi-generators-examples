import { type } from 'arktype'

export const BodyBlobSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'),
)

export type BodyBlobSchema = typeof BodyBlobSchema.infer

export const InvokeEndpointOutputSchema = type({
  Body: type(BodyBlobSchema).and(
    type('unknown').describe(
      '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
    ),
  ),
})

export type InvokeEndpointOutputSchema = typeof InvokeEndpointOutputSchema.infer

export const InternalFailureSchema = type('unknown')

export type InternalFailureSchema = typeof InternalFailureSchema.infer

export const ServiceUnavailableSchema = type('unknown')

export type ServiceUnavailableSchema = typeof ServiceUnavailableSchema.infer

export const ValidationErrorSchema = type('unknown')

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const ModelErrorSchema = type('unknown')

export type ModelErrorSchema = typeof ModelErrorSchema.infer

export const InternalDependencyExceptionSchema = type('unknown')

export type InternalDependencyExceptionSchema = typeof InternalDependencyExceptionSchema.infer

export const ModelNotReadyExceptionSchema = type('unknown')

export type ModelNotReadyExceptionSchema = typeof ModelNotReadyExceptionSchema.infer

export const HeaderSchema = type('string')
  .and(/\p{ASCII}*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HeaderSchema = typeof HeaderSchema.infer

export const InvokeEndpointAsyncOutputSchema = type({
  'InferenceId?': type(HeaderSchema).and(
    type('unknown').describe(
      'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
    ),
  ),
})

export type InvokeEndpointAsyncOutputSchema = typeof InvokeEndpointAsyncOutputSchema.infer

export const CustomAttributesHeaderSchema = type('string')
  .and(/\p{ASCII}*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CustomAttributesHeaderSchema = typeof CustomAttributesHeaderSchema.infer

export const EnableExplanationsHeaderSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EnableExplanationsHeaderSchema = typeof EnableExplanationsHeaderSchema.infer

export const EndpointNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type EndpointNameSchema = typeof EndpointNameSchema.infer

export const InferenceIdSchema = type('string')
  .and(/\A\S[\p{Print}]*\z/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InferenceIdSchema = typeof InferenceIdSchema.infer

export const InputLocationHeaderSchema = type('string')
  .and(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type InputLocationHeaderSchema = typeof InputLocationHeaderSchema.infer

export const InvocationTimeoutSecondsHeaderSchema = type(
  'number.integer >= 1 & number.integer <= 3600',
)

export type InvocationTimeoutSecondsHeaderSchema = typeof InvocationTimeoutSecondsHeaderSchema.infer

export const RequestTTLSecondsHeaderSchema = type('number.integer >= 60 & number.integer <= 21600')

export type RequestTTLSecondsHeaderSchema = typeof RequestTTLSecondsHeaderSchema.infer

export const InvokeEndpointAsyncInputSchema = type({})

export type InvokeEndpointAsyncInputSchema = typeof InvokeEndpointAsyncInputSchema.infer

export const TargetModelHeaderSchema = type('string')
  .and(/\A\S[\p{Print}]*\z/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TargetModelHeaderSchema = typeof TargetModelHeaderSchema.infer

export const TargetVariantHeaderSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type TargetVariantHeaderSchema = typeof TargetVariantHeaderSchema.infer

export const TargetContainerHostnameHeaderSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type TargetContainerHostnameHeaderSchema = typeof TargetContainerHostnameHeaderSchema.infer

export const InvokeEndpointInputSchema = type({
  Body: type(BodyBlobSchema).and(
    type('unknown').describe(
      '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
    ),
  ),
})

export type InvokeEndpointInputSchema = typeof InvokeEndpointInputSchema.infer
