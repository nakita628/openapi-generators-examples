import * as z from 'zod'

export const BodyBlobSchema = z.string().max(6291456)

export type BodyBlobSchema = z.infer<typeof BodyBlobSchema>

export const InvokeEndpointOutputSchema = z.object({
  Body: z.intersection(
    BodyBlobSchema,
    z
      .any()
      .meta({
        description:
          '<p>Includes the inference provided by the model. </p> <p>For information about the format of the response body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p> <p>If the explainer is activated, the body includes the explanations provided by the model. For more information, see the <b>Response section</b> under <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-invoke-endpoint.html#clarify-online-explainability-response">Invoke the Endpoint</a> in the Developer Guide.</p>',
      }),
  ),
})

export type InvokeEndpointOutputSchema = z.infer<typeof InvokeEndpointOutputSchema>

export const InternalFailureSchema = z.any()

export type InternalFailureSchema = z.infer<typeof InternalFailureSchema>

export const ServiceUnavailableSchema = z.any()

export type ServiceUnavailableSchema = z.infer<typeof ServiceUnavailableSchema>

export const ValidationErrorSchema = z.any()

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>

export const ModelErrorSchema = z.any()

export type ModelErrorSchema = z.infer<typeof ModelErrorSchema>

export const InternalDependencyExceptionSchema = z.any()

export type InternalDependencyExceptionSchema = z.infer<typeof InternalDependencyExceptionSchema>

export const ModelNotReadyExceptionSchema = z.any()

export type ModelNotReadyExceptionSchema = z.infer<typeof ModelNotReadyExceptionSchema>

export const HeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .max(1024)

export type HeaderSchema = z.infer<typeof HeaderSchema>

export const InvokeEndpointAsyncOutputSchema = z.object({
  InferenceId: z
    .intersection(
      HeaderSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for an inference request. This will be the same as the <code>InferenceId</code> specified in the input. Amazon SageMaker will generate an identifier for you if you do not specify one.',
        }),
    )
    .exactOptional(),
})

export type InvokeEndpointAsyncOutputSchema = z.infer<typeof InvokeEndpointAsyncOutputSchema>

export const CustomAttributesHeaderSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .max(1024)

export type CustomAttributesHeaderSchema = z.infer<typeof CustomAttributesHeaderSchema>

export const EnableExplanationsHeaderSchema = z.string().regex(/.*/).min(1).max(64)

export type EnableExplanationsHeaderSchema = z.infer<typeof EnableExplanationsHeaderSchema>

export const EndpointNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)

export type EndpointNameSchema = z.infer<typeof EndpointNameSchema>

export const InferenceIdSchema = z
  .string()
  .regex(/\A\S[\p{Print}]*\z/u)
  .min(1)
  .max(64)

export type InferenceIdSchema = z.infer<typeof InferenceIdSchema>

export const InputLocationHeaderSchema = z
  .string()
  .regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .min(1)
  .max(1024)

export type InputLocationHeaderSchema = z.infer<typeof InputLocationHeaderSchema>

export const InvocationTimeoutSecondsHeaderSchema = z.int().min(1).max(3600)

export type InvocationTimeoutSecondsHeaderSchema = z.infer<
  typeof InvocationTimeoutSecondsHeaderSchema
>

export const RequestTTLSecondsHeaderSchema = z.int().min(60).max(21600)

export type RequestTTLSecondsHeaderSchema = z.infer<typeof RequestTTLSecondsHeaderSchema>

export const InvokeEndpointAsyncInputSchema = z.object({})

export type InvokeEndpointAsyncInputSchema = z.infer<typeof InvokeEndpointAsyncInputSchema>

export const TargetModelHeaderSchema = z
  .string()
  .regex(/\A\S[\p{Print}]*\z/u)
  .min(1)
  .max(1024)

export type TargetModelHeaderSchema = z.infer<typeof TargetModelHeaderSchema>

export const TargetVariantHeaderSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)

export type TargetVariantHeaderSchema = z.infer<typeof TargetVariantHeaderSchema>

export const TargetContainerHostnameHeaderSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*/)
  .max(63)

export type TargetContainerHostnameHeaderSchema = z.infer<
  typeof TargetContainerHostnameHeaderSchema
>

export const InvokeEndpointInputSchema = z.object({
  Body: z.intersection(
    BodyBlobSchema,
    z
      .any()
      .meta({
        description:
          '<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html">Common Data Formats-Inference</a>.</p>',
      }),
  ),
})

export type InvokeEndpointInputSchema = z.infer<typeof InvokeEndpointInputSchema>
