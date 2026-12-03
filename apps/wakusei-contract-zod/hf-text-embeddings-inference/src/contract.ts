import { oc } from '@orpc/contract'
import {
  DecodeRequestSchema,
  DecodeResponseSchema,
  EmbedAllRequestSchema,
  EmbedAllResponseSchema,
  EmbedRequestSchema,
  EmbedResponseSchema,
  EmbedSparseRequestSchema,
  EmbedSparseResponseSchema,
  InfoSchema,
  OpenAICompatRequestSchema,
  OpenAICompatResponseSchema,
  PredictRequestSchema,
  PredictResponseSchema,
  RerankRequestSchema,
  RerankResponseSchema,
  SimilarityRequestSchema,
  SimilarityResponseSchema,
  TokenizeRequestSchema,
  TokenizeResponseSchema,
} from './components'

export const contract = {
  postDecode: oc
    .route({
      method: 'POST',
      path: '/decode',
      tags: ['Text Embeddings Inference'],
      summary: 'Decode input ids',
      successDescription: 'Decoded ids',
    })
    .input(DecodeRequestSchema)
    .output(DecodeResponseSchema),
  postEmbed: oc
    .route({
      method: 'POST',
      path: '/embed',
      tags: ['Text Embeddings Inference'],
      summary: 'Get Embeddings. Returns a 424 status code if the model is not an embedding model.',
      successDescription: 'Embeddings',
    })
    .input(EmbedRequestSchema)
    .output(EmbedResponseSchema),
  postEmbedAll: oc
    .route({
      method: 'POST',
      path: '/embed_all',
      tags: ['Text Embeddings Inference'],
      summary: 'Get all Embeddings without Pooling.',
      description: 'Returns a 424 status code if the model is not an embedding model.',
      successDescription: 'Embeddings',
    })
    .input(EmbedAllRequestSchema)
    .output(EmbedAllResponseSchema),
  postEmbedSparse: oc
    .route({
      method: 'POST',
      path: '/embed_sparse',
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Sparse Embeddings. Returns a 424 status code if the model is not an embedding model with SPLADE pooling.',
      successDescription: 'Embeddings',
    })
    .input(EmbedSparseRequestSchema)
    .output(EmbedSparseResponseSchema),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    tags: ['Text Embeddings Inference'],
    summary: 'Health check method',
    successDescription: 'Everything is working fine',
  }),
  getInfo: oc
    .route({
      method: 'GET',
      path: '/info',
      tags: ['Text Embeddings Inference'],
      summary: 'Text Embeddings Inference endpoint info',
      successDescription: 'Served model info',
    })
    .output(InfoSchema),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['Text Embeddings Inference'],
    summary: 'Prometheus metrics scrape endpoint',
    successDescription: 'Prometheus Metrics',
  }),
  postPredict: oc
    .route({
      method: 'POST',
      path: '/predict',
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Predictions. Returns a 424 status code if the model is not a Sequence Classification model',
      successDescription: 'Predictions',
    })
    .input(PredictRequestSchema)
    .output(PredictResponseSchema),
  postRerank: oc
    .route({
      method: 'POST',
      path: '/rerank',
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Ranks. Returns a 424 status code if the model is not a Sequence Classification model with',
      description: 'a single class.',
      successDescription: 'Ranks',
    })
    .input(RerankRequestSchema)
    .output(RerankResponseSchema),
  postSimilarity: oc
    .route({
      method: 'POST',
      path: '/similarity',
      tags: ['Text Embeddings Inference'],
      summary:
        'Get Sentence Similarity. Returns a 424 status code if the model is not an embedding model.',
      successDescription: 'Sentence Similarity',
    })
    .input(SimilarityRequestSchema)
    .output(SimilarityResponseSchema),
  postTokenize: oc
    .route({
      method: 'POST',
      path: '/tokenize',
      tags: ['Text Embeddings Inference'],
      summary: 'Tokenize inputs',
      successDescription: 'Tokenized ids',
    })
    .input(TokenizeRequestSchema)
    .output(TokenizeResponseSchema),
  postV1Embeddings: oc
    .route({
      method: 'POST',
      path: '/v1/embeddings',
      tags: ['Text Embeddings Inference'],
      summary:
        'OpenAI compatible route. Returns a 424 status code if the model is not an embedding model.',
      successDescription: 'Embeddings',
    })
    .input(OpenAICompatRequestSchema)
    .output(OpenAICompatResponseSchema),
}
