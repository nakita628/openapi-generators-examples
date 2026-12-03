import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ChatCompletionSchema,
  ChatRequestSchema,
  ChatTokenizeResponseSchema,
  CompatGenerateRequestSchema,
  CompletionFinalSchema,
  CompletionRequestSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  InfoSchema,
  ModelInfoSchema,
  SagemakerRequestSchema,
  SagemakerResponseSchema,
  TokenizeResponseSchema,
} from './components'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens if `stream == false` or a stream of token if `stream == true`',
      successDescription: 'Generated Text',
    })
    .input(CompatGenerateRequestSchema)
    .output(type(GenerateResponseSchema).array()),
  postChatTokenize: oc
    .route({
      method: 'POST',
      path: '/chat_tokenize',
      tags: ['Text Generation Inference'],
      summary: 'Template and tokenize ChatRequest',
      successDescription: 'Templated and tokenized ChatRequest',
    })
    .input(ChatRequestSchema)
    .output(ChatTokenizeResponseSchema),
  postGenerate: oc
    .route({
      method: 'POST',
      path: '/generate',
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens',
      successDescription: 'Generated Text',
    })
    .input(GenerateRequestSchema)
    .output(GenerateResponseSchema),
  postGenerateStream: oc
    .route({
      method: 'POST',
      path: '/generate_stream',
      tags: ['Text Generation Inference'],
      summary: 'Generate a stream of token using Server-Sent Events',
      successDescription: 'Generated Text',
    })
    .input(GenerateRequestSchema),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    tags: ['Text Generation Inference'],
    summary: 'Health check method',
    successDescription: 'Everything is working fine',
  }),
  getInfo: oc
    .route({
      method: 'GET',
      path: '/info',
      tags: ['Text Generation Inference'],
      summary: 'Text Generation Inference endpoint info',
      successDescription: 'Served model info',
    })
    .output(InfoSchema),
  postInvocations: oc
    .route({
      method: 'POST',
      path: '/invocations',
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens from Sagemaker request',
      successDescription: 'Generated Chat Completion',
    })
    .input(SagemakerRequestSchema)
    .output(SagemakerResponseSchema),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['Text Generation Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    successDescription: 'Prometheus Metrics',
  }),
  postTokenize: oc
    .route({
      method: 'POST',
      path: '/tokenize',
      tags: ['Text Generation Inference'],
      summary: 'Tokenize inputs',
      successDescription: 'Tokenized ids',
    })
    .input(GenerateRequestSchema)
    .output(TokenizeResponseSchema),
  postV1ChatCompletions: oc
    .route({
      method: 'POST',
      path: '/v1/chat/completions',
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens',
      successDescription: 'Generated Chat Completion',
    })
    .input(ChatRequestSchema)
    .output(ChatCompletionSchema),
  postV1Completions: oc
    .route({
      method: 'POST',
      path: '/v1/completions',
      tags: ['Text Generation Inference'],
      summary: 'Generate tokens',
      successDescription: 'Generated Chat Completion',
    })
    .input(CompletionRequestSchema)
    .output(CompletionFinalSchema),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['Text Generation Inference'],
      summary: 'Get model info',
      successDescription: 'Served model info',
    })
    .output(ModelInfoSchema),
}
