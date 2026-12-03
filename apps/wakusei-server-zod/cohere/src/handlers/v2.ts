import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiMetaSchema,
  BatchSchema,
  CancelBatchResponseSchema,
  ChatMessagesSchema,
  ChatResponseV2Schema,
  CitationOptionsSchema,
  CreateBatchResponseSchema,
  DocumentSchema,
  EmbedByTypeResponseSchema,
  EmbedInputSchema,
  EmbedInputTypeSchema,
  EmbeddingTypeSchema,
  GetBatchResponseSchema,
  ListBatchesResponseSchema,
  ParseDocumentSchema,
  ParseOutputFormatSchema,
  ParseResponseSchema,
  RerankRelevantSpanResponseSchema,
  RerankRelevantSpansSchema,
  ResponseFormatV2Schema,
  StreamedChatResponseV2Schema,
  ThinkingSchema,
  ToolV2Schema,
} from '../components'

export const postV2Chat = os
  .route({
    method: 'POST',
    path: '/v2/chat',
    summary: 'Chat API (v2)',
    description:
      'Generates a text response to a user message and streams it down, token by token. To learn how to use the Chat API with streaming follow our [Text Generation guides](https://docs.cohere.com/v2/docs/chat-api).\n\nFollow the [Migration Guide](https://docs.cohere.com/v2/docs/migrating-v1-to-v2) for instructions on moving from API v1 to API v2.\n',
  })
  .input(
    z.object({
      stream: z
        .boolean()
        .meta({
          description:
            'Defaults to `false`.\n\nWhen `true`, the response will be a SSE stream of events.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n',
        })
        .exactOptional(),
      model: z
        .string()
        .meta({
          description:
            'The name of a compatible [Cohere model](https://docs.cohere.com/v2/docs/models).',
        }),
      messages: ChatMessagesSchema,
      tools: z
        .array(ToolV2Schema)
        .meta({
          description:
            "A list of tools (functions) available to the model. The model response may contain 'tool_calls' to the specified tools.\n\nLearn more in the [Tool Use guide](https://docs.cohere.com/docs/tools).\n",
        })
        .exactOptional(),
      strict_tools: z
        .boolean()
        .meta({
          description:
            'When set to `true`, tool calls in the Assistant message will be forced to follow the tool definition strictly. Learn more in the [Structured Outputs (Tools) guide](https://docs.cohere.com/docs/structured-outputs-json#structured-outputs-tools).\n\n**Note**: The first few requests with a new set of tools will take longer to process.\n',
        })
        .exactOptional(),
      documents: z
        .array(z.xor([z.string(), DocumentSchema]))
        .meta({
          description:
            'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is either a string or document object with content and metadata.\n',
        })
        .exactOptional(),
      citation_options: CitationOptionsSchema.exactOptional(),
      response_format: ResponseFormatV2Schema.exactOptional(),
      safety_mode: z
        .enum(['CONTEXTUAL', 'STRICT', 'OFF'])
        .meta({
          description:
            'Used to select the [safety instruction](https://docs.cohere.com/v2/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `OFF` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n',
        })
        .exactOptional(),
      max_tokens: z
        .int()
        .meta({
          description:
            'The maximum number of output tokens the model will generate in the response. If not set, `max_tokens` defaults to the model\'s maximum output token limit. You can find the maximum output token limits for each model in the [model documentation](https://docs.cohere.com/docs/models).\n\n**Note**: Setting a low value may result in incomplete generations. In such cases, the `finish_reason` field in the response will be set to `"MAX_TOKENS"`.\n\n**Note**: If `max_tokens` is set higher than the model\'s maximum output token limit, the generation will be capped at that model-specific maximum limit.\n',
        })
        .exactOptional(),
      stop_sequences: z
        .array(z.string())
        .meta({
          description:
            'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n',
        })
        .exactOptional(),
      temperature: z
        .float32()
        .min(0)
        .max(1)
        .meta({
          description:
            'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n',
        })
        .exactOptional(),
      seed: z
        .int()
        .min(0)
        .max(18446744073709552000)
        .meta({
          description:
            'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n',
        })
        .exactOptional(),
      frequency_penalty: z
        .float32()
        .meta({
          description:
            'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n',
        })
        .exactOptional(),
      presence_penalty: z
        .float32()
        .meta({
          description:
            'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n',
        })
        .exactOptional(),
      k: z
        .int()
        .min(0)
        .max(500)
        .default(0)
        .meta({
          description:
            'Ensures that only the top `k` most likely tokens are considered for generation at each step. When `k` is set to `0`, k-sampling is disabled.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
        })
        .exactOptional(),
      p: z
        .float32()
        .min(0.01)
        .max(0.99)
        .default(0.75)
        .meta({
          description:
            'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
        })
        .exactOptional(),
      logprobs: z
        .boolean()
        .meta({
          description:
            'Defaults to `false`. When set to `true`, the log probabilities of the generated tokens will be included in the response.\n',
        })
        .exactOptional(),
      tool_choice: z
        .enum(['REQUIRED', 'NONE'])
        .meta({
          description:
            "Used to control whether or not the model will be forced to use a tool when answering. When `REQUIRED` is specified, the model will be forced to use at least one of the user-defined tools, and the `tools` parameter must be passed in the request.\nWhen `NONE` is specified, the model will be forced **not** to use one of the specified tools, and give a direct response.\nIf tool_choice isn't specified, then the model is free to choose whether to use the specified tools or not.\n\n**Note**: This parameter is only compatible with models [Command-r7b](https://docs.cohere.com/v2/docs/command-r7b) and newer.\n",
        })
        .exactOptional(),
      thinking: ThinkingSchema.exactOptional(),
      priority: z
        .int()
        .min(0)
        .max(999)
        .default(0)
        .meta({
          description:
            'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        })
        .exactOptional(),
    }),
  )
  .output(z.xor([ChatResponseV2Schema, StreamedChatResponseV2Schema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Parse = os
  .route({
    method: 'POST',
    path: '/v2/parse',
    summary: 'Parse API (v2)',
    description:
      'Parse a document image into structured output. Use `output_format` to select\nblocks or markdown (default).\n\nCurrently supports `document.type = image_url` only (data URI or remote http(s)\nimage URL). PDF / file URL inputs are not yet supported.\n\nImage limits: 20 MB file size; 50 megapixels or 200 MB decoded (whichever is\nexceeded first).\n',
  })
  .input(
    z.object({
      model: z
        .string()
        .meta({
          description:
            'The name of a compatible [Cohere Parse model](https://docs.cohere.com/docs/parse).',
        }),
      document: ParseDocumentSchema,
      output_format: ParseOutputFormatSchema.exactOptional(),
    }),
  )
  .output(ParseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Embed = os
  .route({
    method: 'POST',
    path: '/v2/embed',
    summary: 'Embed API (v2)',
    description:
      'This endpoint returns text embeddings. An embedding is a list of floating point numbers that captures semantic information about the text that it represents.\n\nEmbeddings can be used to create text classifiers as well as empower semantic search. To learn more about embeddings, see the embedding page.\n\nIf you want to learn more how to use the embedding model, have a look at the [Semantic Search Guide](https://docs.cohere.com/docs/semantic-search).',
  })
  .input(
    z.object({
      texts: z
        .array(z.string().meta({ writeOnly: true }))
        .min(1)
        .max(96)
        .meta({
          description:
            'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
          writeOnly: true,
        })
        .exactOptional(),
      images: z
        .array(z.string().meta({ writeOnly: true }))
        .min(1)
        .meta({
          description:
            'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
        })
        .exactOptional(),
      model: z
        .string()
        .meta({
          description:
            'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
          writeOnly: true,
        }),
      input_type: EmbedInputTypeSchema,
      inputs: z
        .array(EmbedInputSchema)
        .meta({
          description:
            'An array of inputs for the model to embed. Maximum number of inputs per call is `96`. An input can contain a mix of text and image components.',
        })
        .exactOptional(),
      max_tokens: z
        .int()
        .meta({
          description:
            'The maximum number of tokens to embed per input. If the input text is longer than this, it will be truncated according to the `truncate` parameter.',
        })
        .exactOptional(),
      output_dimension: z
        .int()
        .meta({
          description:
            'The number of dimensions of the output embedding. This is only available for [`embed-v4`](https://docs.cohere.com/docs/cohere-embed) and newer models.\nFor supported dimensions, please refer to the [Embed models](https://docs.cohere.com/docs/cohere-embed) page.',
        })
        .exactOptional(),
      embedding_types: z
        .array(EmbeddingTypeSchema)
        .default(['float'])
        .meta({
          description:
            'Specifies the types of embeddings you want to get back. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"base64"`: Use this when you want to get back base64 embeddings. Supported with Embed v3.0 and newer Embed models.',
          writeOnly: true,
        })
        .exactOptional(),
      truncate: z
        .enum(['NONE', 'START', 'END'])
        .default('END')
        .meta({
          description:
            'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
          writeOnly: true,
        })
        .exactOptional(),
      priority: z
        .int()
        .min(0)
        .max(999)
        .default(0)
        .meta({
          description:
            'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        })
        .exactOptional(),
    }),
  )
  .output(EmbedByTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2AudioTranscriptions = os
  .route({
    method: 'POST',
    path: '/v2/audio/transcriptions',
    tags: ['/audio/transcriptions'],
    summary: 'Create a transcription',
    description: 'Transcribe an audio file.',
    successDescription: 'A successful response.',
  })
  .output(z.object({ text: z.string().meta({ description: 'The transcribed text.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Batches = os
  .route({
    method: 'GET',
    path: '/v2/batches',
    tags: ['/batches'],
    summary: 'List batches',
    description: 'List the batches for the current user',
    successDescription: 'A successful response.',
  })
  .input(
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  )
  .output(ListBatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Batches = os
  .route({
    method: 'POST',
    path: '/v2/batches',
    tags: ['/batches'],
    summary: 'Create a batch',
    description: 'Creates and executes a batch from an uploaded dataset of requests',
    successDescription: 'A successful response.',
  })
  .input(BatchSchema)
  .output(CreateBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BatchesId = os
  .route({
    method: 'GET',
    path: '/v2/batches/{id}',
    tags: ['/batches'],
    summary: 'Retrieve a batch',
    description: 'Retrieves a batch',
    successDescription: 'A successful response.',
  })
  .input(z.object({ id: z.string() }))
  .output(GetBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BatchesIdCancel = os
  .route({
    method: 'POST',
    path: '/v2/batches/{id}:cancel',
    tags: ['/batches'],
    summary: 'Cancel a batch',
    description: 'Cancels an in-progress batch',
    successDescription: 'A successful response.',
  })
  .input(z.object({ id: z.string() }))
  .output(CancelBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Rerank = os
  .route({
    method: 'POST',
    path: '/v2/rerank',
    summary: 'Rerank API (v2)',
    description:
      'This endpoint takes in a query and a list of texts and produces an ordered array with each text assigned a relevance score.',
  })
  .input(
    z.object({
      model: z
        .string()
        .meta({
          description:
            'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
        }),
      query: z.string().meta({ description: 'The search query' }),
      documents: z
        .array(z.string())
        .meta({
          description:
            'A list of texts that will be compared to the `query`.\nFor optimal performance we recommend against sending more than 1,000 documents in a single request.\n\n**Note**: long documents will automatically be truncated to the value of `max_tokens_per_doc`.\n\n**Note**: structured data should be formatted as YAML strings for best performance.',
        }),
      top_n: z
        .int()
        .min(1)
        .meta({
          description:
            'Limits the number of returned rerank results to the specified value. If not passed, all the rerank results will be returned.',
        })
        .exactOptional(),
      max_tokens_per_doc: z
        .int()
        .meta({
          description:
            'Defaults to `4096`. Long documents will be automatically truncated to the specified number of tokens.',
        })
        .exactOptional(),
      relevant_spans: RerankRelevantSpansSchema.exactOptional(),
      priority: z
        .int()
        .min(0)
        .max(999)
        .default(0)
        .meta({
          description:
            'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().exactOptional(),
      results: z
        .array(
          z.object({
            index: z
              .int()
              .meta({
                description:
                  'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
              }),
            relevance_score: z
              .float32()
              .meta({
                description:
                  'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
              }),
            relevant_spans: z
              .array(RerankRelevantSpanResponseSchema)
              .meta({
                description:
                  'The spans of this document that are most relevant to the query, ordered from most to least relevant. Only returned when the request enabled `relevant_spans` and the model found at least one span for the document.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An ordered list of ranked documents' }),
      meta: ApiMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
