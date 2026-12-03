import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InferenceResponseSchema,
  MetadataModelResponseSchema,
  MetadataServerResponseSchema,
  ParametersSchema,
  RequestInputSchema,
  RequestOutputSchema,
} from '../components'

export const getV2HealthLive = os
  .route({
    method: 'GET',
    path: '/v2/health/live',
    summary: 'Server Live',
    description:
      'The “server live” API indicates if the inference server is able to receive and respond to metadata and inference requests. The “server live” API can be used directly to implement the Kubernetes livenessProbe.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2HealthReady = os
  .route({
    method: 'GET',
    path: '/v2/health/ready',
    summary: 'Server Ready',
    description:
      'The “server ready” health API indicates if all the models are ready for inferencing. The “server ready” health API can be used directly to implement the Kubernetes readinessProbe.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ModelsMODELNAMEVersionsMODELVERSIONReady = os
  .route({
    method: 'GET',
    path: '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/ready',
    summary: 'Model Ready',
    description:
      'The “model ready” health API indicates if a specific model is ready for inferencing. The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies.',
  })
  .input(z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2 = os
  .route({
    method: 'GET',
    path: '/v2/',
    summary: 'Server Metadata',
    description:
      'The server metadata endpoint provides information about the server. A server metadata request is made with an HTTP GET to a server metadata endpoint. In the corresponding response the HTTP body contains the [Server Metadata Response JSON Object](#server-metadata-response-json-object) or the [Server Metadata Response JSON Error Object](#server-metadata-response-json-error-object).',
  })
  .output(MetadataServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ModelsMODELNAMEVersionsMODELVERSION = os
  .route({
    method: 'GET',
    path: '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}',
    summary: 'Model Metadata',
    description:
      'The per-model metadata endpoint provides information about a model. A model metadata request is made with an HTTP GET to a model metadata endpoint. In the corresponding response the HTTP body contains the [Model Metadata Response JSON Object](#model-metadata-response-json-object) or the [Model Metadata Response JSON Error Object](#model-metadata-response-json-error-object). The model name and (optionally) version must be available in the URL. If a version is not provided the server may choose a version based on its own policies or return an error.',
  })
  .input(z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() }))
  .output(MetadataModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ModelsMODELNAMEVersionsMODELVERSIONInfer = os
  .route({
    method: 'POST',
    path: '/v2/models/${MODEL_NAME}/versions/${MODEL_VERSION}/infer',
    summary: 'Inference',
    description:
      'An inference request is made with an HTTP POST to an inference endpoint. In the request the HTTP body contains the [Inference Request JSON Object](#inference-request-json-object). In the corresponding response the HTTP body contains the [Inference Response JSON Object](#inference-response-json-object) or [Inference Response JSON Error Object](#inference-response-json-error-object). See [Inference Request Examples](#inference-request-examples) for some example HTTP/REST requests and responses.',
  })
  .input(
    z.object({
      MODEL_NAME: z.string(),
      MODEL_VERSION: z.string(),
      id: z.string().exactOptional(),
      parameters: ParametersSchema.exactOptional(),
      inputs: z.array(RequestInputSchema),
      outputs: z.array(RequestOutputSchema).exactOptional(),
    }),
  )
  .output(InferenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
