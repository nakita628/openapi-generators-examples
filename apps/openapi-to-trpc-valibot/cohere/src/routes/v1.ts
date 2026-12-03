import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiMetaSchema,
  ChatConnectorSchema,
  ChatDocumentSchema,
  ClassifyExampleSchema,
  CompatibleEndpointSchema,
  CreateConnectorOAuthSchema,
  CreateConnectorRequestSchema,
  CreateConnectorResponseSchema,
  CreateConnectorServiceAuthSchema,
  CreateEmbedJobRequestSchema,
  CreateEmbedJobResponseSchema,
  CreateFinetunedModelResponseSchema,
  DatasetSchema,
  DatasetTypeSchema,
  DatasetValidationStatusSchema,
  DeleteConnectorResponseSchema,
  DeleteFinetunedModelResponseSchema,
  EmbedByTypeResponseSchema,
  EmbedFloatsResponseSchema,
  EmbedInputTypeSchema,
  EmbedJobSchema,
  EmbeddingTypeSchema,
  FinetunedModelSchema,
  GenerationSchema,
  GetConnectorResponseSchema,
  GetFinetunedModelResponseSchema,
  GetModelResponseSchema,
  ListConnectorsResponseSchema,
  ListEmbedJobResponseSchema,
  ListEventsResponseSchema,
  ListFinetunedModelsResponseSchema,
  ListModelsResponseSchema,
  ListTrainingStepMetricsResponseSchema,
  MessageSchema,
  NonStreamedChatResponseSchema,
  OAuthAuthorizeResponseSchema,
  RerankDocumentSchema,
  ResponseFormatSchema,
  SettingsSchema,
  StatusSchema,
  StreamedChatResponseSchema,
  ToolResultSchema,
  ToolSchema,
  UpdateConnectorResponseSchema,
  UpdateFinetunedModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Chat: t.procedure
    .input(
      v.object({
        message: v.pipe(
          v.string(),
          v.description(
            'Text input for the model to respond to.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of a compatible [Cohere model](https://docs.cohere.com/docs/models) or the ID of a [fine-tuned](https://docs.cohere.com/docs/chat-fine-tuning) model.\n\nCompatible Deployments: Cohere Platform, Private Deployments\n',
            ),
          ),
        ),
        stream: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Defaults to `false`.\n\nWhen `true`, the response will be a JSON stream of events. The final event will contain the complete response, and will have an `event_type` of `"stream-end"`.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        preamble: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "When specified, the default Cohere preamble will be replaced with the provided one. Preambles are a part of the prompt used to adjust the model's overall behavior and conversation style, and use the `SYSTEM` role.\n\nThe `SYSTEM` role is also used for the contents of the optional `chat_history=` parameter. When used with the `chat_history=` parameter it adds content throughout a conversation. Conversely, when used with the `preamble=` parameter it adds content at the start of the conversation only.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            ),
          ),
        ),
        chat_history: v.optional(
          v.pipe(
            v.pipe(v.array(MessageSchema), v.minLength(0)),
            v.description(
              "A list of previous messages between the user and the model, giving the model conversational context for responding to the user's `message`.\n\nEach item represents a single message in the chat history, excluding the current user turn. It has two properties: `role` and `message`. The `role` identifies the sender (`CHATBOT`, `SYSTEM`, or `USER`), while the `message` contains the text content.\n\nThe chat_history parameter should not be used for `SYSTEM` messages in most cases. Instead, to add a `SYSTEM` role message at the beginning of a conversation, the `preamble` parameter should be used.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            ),
          ),
        ),
        conversation_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An alternative to `chat_history`.\n\nProviding a `conversation_id` creates or resumes a persisted conversation with the specified ID. The ID can be any non empty string.\n\nCompatible Deployments: Cohere Platform\n',
            ),
          ),
        ),
        prompt_truncation: v.optional(
          v.pipe(
            v.picklist(['OFF', 'AUTO', 'AUTO_PRESERVE_ORDER']),
            v.description(
              'Defaults to `AUTO` when `connectors` are specified and `OFF` in all other cases.\n\nDictates how the prompt will be constructed.\n\nWith `prompt_truncation` set to "AUTO", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be changed and ranked by relevance.\n\nWith `prompt_truncation` set to "AUTO_PRESERVE_ORDER", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be preserved as they are inputted into the API.\n\nWith `prompt_truncation` set to "OFF", no elements will be dropped. If the sum of the inputs exceeds the model\'s context length limit, a `TooManyTokens` error will be returned.\n\nCompatible Deployments:\n - AUTO: Cohere Platform Only\n - AUTO_PRESERVE_ORDER: Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        connectors: v.optional(
          v.pipe(
            v.pipe(v.array(ChatConnectorSchema), v.minLength(0)),
            v.description(
              'Accepts `{"id": "web-search"}`, and/or the `"id"` for a custom [connector](https://docs.cohere.com/docs/connectors), if you\'ve [created](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) one.\n\nWhen specified, the model\'s reply will be enriched with information found by querying each of the connectors (RAG).\n\nCompatible Deployments: Cohere Platform\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        search_queries_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Defaults to `false`.\n\nWhen `true`, the response will only contain a list of generated search queries, but no search will take place, and no reply from the model to the user's `message` will be generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.array(ChatDocumentSchema),
            v.description(
              'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is a string-string dictionary.\n\nExample:\n```\n[\n  { "title": "Tall penguins", "text": "Emperor penguins are the tallest." },\n  { "title": "Penguin habitats", "text": "Emperor penguins only live in Antarctica." },\n]\n```\n\nKeys and values from each document will be serialized to a string and passed to the model. The resulting generation will include citations that reference some of these documents.\n\nSome suggested keys are "text", "author", and "date". For better generation quality, it is recommended to keep the total word count of the strings in the dictionary to under 300 words.\n\nAn `id` field (string) can be optionally supplied to identify the document in the citations. This field will not be passed to the model.\n\nAn `_excludes` field (array of strings) can be optionally supplied to omit some key-value pairs from being shown to the model. The omitted fields will still show up in the citation object. The "_excludes" field will not be passed to the model.\n\nSee [\'Document Mode\'](https://docs.cohere.com/docs/retrieval-augmented-generation-rag#document-mode) in the guide for more information.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        citation_quality: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED', 'FAST', 'ACCURATE', 'OFF']),
            v.description(
              'Defaults to `"enabled"`.\nCitations are enabled by default for models that support it, but can be turned off by setting `"type": "disabled"`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        temperature: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description(
              'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        max_tokens: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        max_input_tokens: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The maximum number of input tokens to send to the model. If not specified, `max_input_tokens` is the model's context length limit minus a small buffer.\n\nInput will be truncated according to the `prompt_truncation` parameter.\n\nCompatible Deployments: Cohere Platform\n",
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        k: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)), 0),
          v.description(
            'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
        p: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0.01), v.maxValue(0.99)), 0.75),
          v.description(
            'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
          v.metadata({ writeOnly: true }),
        ),
        seed: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
            v.description(
              'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        stop_sequences: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        frequency_penalty: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        presence_penalty: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        raw_prompting: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When enabled, the user's prompt will be sent to the model without\nany pre-processing.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            ),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.pipe(v.array(ToolSchema), v.minLength(0)),
            v.description(
              'A list of available tools (functions) that the model may suggest invoking before producing a text response.\n\nWhen `tools` is passed (without `tool_results`), the `text` field in the response will be `""` and the `tool_calls` field in the response will be populated with a list of tool calls that need to be made. If no calls need to be made, the `tool_calls` array will be empty.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        tool_results: v.optional(
          v.pipe(
            v.pipe(v.array(ToolResultSchema), v.minLength(0)),
            v.description(
              'A list of results from invoking tools recommended by the model in the previous chat turn. Results are used to produce a text response and will be referenced in citations. When using `tool_results`, `tools` must be passed as well.\nEach tool_result contains information about how it was invoked, as well as a list of outputs in the form of dictionaries.\n\n**Note**: `outputs` must be a list of objects. If your tool returns a single object (eg `{"status": 200}`), make sure to wrap it in a list.\n```\ntool_results = [\n  {\n    "call": {\n      "name": <tool name>,\n      "parameters": {\n        <param name>: <param value>\n      }\n    },\n    "outputs": [{\n      <key>: <value>\n    }]\n  },\n  ...\n]\n```\n**Note**: Chat calls with `tool_results` should not be included in the Chat history to avoid duplication of the message text.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
        force_single_step: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Forces the chat to be single step. Defaults to `false`.'),
          ),
        ),
        response_format: v.optional(ResponseFormatSchema),
        safety_mode: v.optional(
          v.pipe(
            v.picklist(['CONTEXTUAL', 'STRICT', 'NONE']),
            v.description(
              'Used to select the [safety instruction](https://docs.cohere.com/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `NONE` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools`, `tool_results` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            ),
          ),
        ),
      }),
    )
    .output(v.union([NonStreamedChatResponseSchema, StreamedChatResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Generate: t.procedure
    .input(
      v.pipe(
        v.object({
          prompt: v.pipe(
            v.string(),
            v.description(
              'The input text that serves as the starting point for generating the response.\nNote: The prompt will be pre-processed and modified before reaching the model.\n',
            ),
            v.metadata({ examples: ['Please explain to me how LLMs work'], writeOnly: true }),
          ),
          model: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The identifier of the model to generate with. See the available [Cohere models](https://docs.cohere.com/docs/models).\nSmaller, "light" models are faster, while larger models will perform better. [Custom models](https://docs.cohere.com/docs/training-custom-models) can also be supplied with their full ID.',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          num_generations: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The maximum number of generations that will be returned. Defaults to `1`, min value of `1`, max value of `5`.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          stream: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'When `true`, the response will be a JSON stream of events. Streaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nThe final event will contain the complete response, and will contain an `is_finished` field set to `true`. The event will also contain a `finish_reason`, which can be one of the following:\n- `COMPLETE` - the model sent back a finished reply\n- `MAX_TOKENS` - the reply was cut off because the model reached the maximum number of tokens for its context length\n- `ERROR` - something went wrong when generating the reply\n- `ERROR_TOXIC` - the model generated a reply that was deemed toxic\n',
              ),
            ),
          ),
          max_tokens: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nThis parameter is off by default, and if it's not specified, the model will continue generating until it emits an EOS completion token. See [BPE Tokens](/bpe-tokens-wiki) for more details.\n\nCan only be set to `0` if `return_likelihoods` is set to `ALL` to get the likelihood of the prompt.\n",
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          truncate: v.pipe(
            v.optional(v.picklist(['NONE', 'START', 'END']), 'END'),
            v.description(
              'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
            ),
            v.metadata({ writeOnly: true }),
          ),
          temperature: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations. See [Temperature](/temperature-wiki) for more details.\nDefaults to `0.75`, min value of `0.0`, max value of `5.0`.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          seed: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
              v.description(
                'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              ),
            ),
          ),
          preset: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Identifier of a custom preset. A preset is a combination of parameters, such as prompt, temperature etc. You can create presets in the [playground](https://dashboard.cohere.com/playground/generate).\nWhen a preset is specified, the `prompt` parameter becomes optional, and any included parameters will override the preset's parameters.\n",
              ),
              v.metadata({ examples: ['my-preset-a58sbd'], writeOnly: true }),
            ),
          ),
          end_sequences: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The generated text will be cut at the beginning of the earliest occurrence of an end sequence. The sequence will be excluded from the text.',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          stop_sequences: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The generated text will be cut at the end of the earliest occurrence of a stop sequence. The sequence will be included the text.',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          k: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          p: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          frequency_penalty: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Used to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          presence_penalty: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nCan be used to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          return_likelihoods: v.pipe(
            v.optional(v.picklist(['GENERATION', 'ALL', 'NONE']), 'NONE'),
            v.description(
              'One of `GENERATION|NONE` to specify how and if the token likelihoods are returned with the response. Defaults to `NONE`.\n\nIf `GENERATION` is selected, the token likelihoods will only be provided for generated text.\n\nWARNING: `ALL` is deprecated, and will be removed in a future release.',
            ),
          ),
          raw_prompting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "When enabled, the user's prompt will be sent to the model without any pre-processing.",
              ),
            ),
          ),
        }),
        v.metadata({ writeOnly: true }),
      ),
    )
    .output(GenerationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Embed: t.procedure
    .input(
      v.object({
        texts: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
              v.minLength(1),
              v.maxLength(96),
            ),
            v.description(
              'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        images: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))), v.minLength(1)),
            v.description(
              'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
            ),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        input_type: v.optional(EmbedInputTypeSchema),
        embedding_types: v.optional(
          v.pipe(
            v.array(EmbeddingTypeSchema),
            v.description(
              'Specifies the types of embeddings you want to get back. Not required and default is None, which returns the Embed Floats response type. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        truncate: v.pipe(
          v.optional(v.picklist(['NONE', 'START', 'END']), 'END'),
          v.description(
            'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([
          EmbedFloatsResponseSchema,
          v.object({ response_type: v.literal('embeddings_floats') }),
        ]),
        v.intersect([
          EmbedByTypeResponseSchema,
          v.object({ response_type: v.literal('embeddings_by_type') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmbedJobs: t.procedure.output(ListEmbedJobResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1EmbedJobs: t.procedure
    .input(CreateEmbedJobRequestSchema)
    .output(CreateEmbedJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmbedJobsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EmbedJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedJobsIdCancel: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Rerank: t.procedure
    .input(
      v.object({
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
            ),
          ),
        ),
        query: v.pipe(v.string(), v.description('The search query')),
        documents: v.pipe(
          v.array(v.union([v.string(), RerankDocumentSchema])),
          v.description(
            'A list of document objects or strings to rerank.\nIf a document is provided the text fields is required and all other fields will be preserved in the response.\n\nThe total max chunks (length of documents * max_chunks_per_doc) must be less than 10000.\n\nWe recommend a maximum of 1,000 documents for optimal endpoint performance.',
          ),
        ),
        top_n: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The number of most relevant documents or indices to return, defaults to the length of the documents',
            ),
          ),
        ),
        rank_fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "If a JSON object is provided, you can specify which keys you would like to have considered for reranking. The model will rerank based on order of the fields passed in (i.e. rank_fields=['title','author','text'] will rerank using the values in title, author, text  sequentially. If the length of title, author, and text exceeds the context length of the model, the chunking will not re-consider earlier fields). If not provided, the model will use the default text field for ranking.",
            ),
          ),
        ),
        return_documents: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '- If false, returns results without the doc text - the api will return a list of {index, relevance score} where index is inferred from the list passed into the request.\n- If true, returns results with the doc text passed in - the api will return an ordered list of {index, text, relevance score} where index + text refers to the list passed into the request.',
          ),
        ),
        max_chunks_per_doc: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10),
          v.description('The maximum number of chunks to produce internally from a document'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.optional(v.string()),
        results: v.pipe(
          v.array(
            v.object({
              document: v.optional(
                v.pipe(
                  v.object({
                    text: v.pipe(v.string(), v.description('The text of the document to rerank')),
                  }),
                  v.description(
                    'If `return_documents` is set as `false` this will return none, if `true` it will return the documents passed in',
                  ),
                ),
              ),
              index: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
                ),
              ),
              relevance_score: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
                ),
              ),
            }),
          ),
          v.description('An ordered list of ranked documents'),
        ),
        meta: v.optional(ApiMetaSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Classify: t.procedure
    .input(
      v.object({
        inputs: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.metadata({ writeOnly: true }))), v.maxLength(96)),
          v.description(
            'A list of up to 96 texts to be classified. Each one must be a non-empty string.\nThere is, however, no consistent, universal limit to the length a particular input can be. We perform classification on the first `x` tokens of each input, and `x` varies depending on which underlying model is powering classification. The maximum token length for each model is listed in the "max tokens" column [here](https://docs.cohere.com/docs/models).\nNote: by default the `truncate` parameter is set to `END`, so tokens exceeding the limit will be automatically dropped. This behavior can be disabled by setting `truncate` to `NONE`, which will result in validation errors for longer texts.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        examples: v.optional(
          v.pipe(
            v.pipe(v.array(ClassifyExampleSchema), v.maxLength(2500)),
            v.description(
              'An array of examples to provide context to the model. Each example is a text string and its associated label/class. Each unique label requires at least 2 examples associated with it; the maximum number of examples is 2500, and each example has a maximum length of 512 tokens. The values should be structured as `{text: "...",label: "..."}`.\nNote: [Fine-tuned Models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don\'t require the `examples` parameter to be passed in explicitly.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of a [Fine-tuned](https://docs.cohere.com/v2/docs/classify-starting-the-training) Classify model',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        preset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ID of a custom playground preset. You can create presets in the [playground](https://dashboard.cohere.com/playground). If you use a preset, all other parameters become optional, and any included parameters will override the preset's parameters.",
            ),
            v.metadata({ examples: ['my-preset-a58sbd'], deprecated: true, writeOnly: true }),
          ),
        ),
        truncate: v.pipe(
          v.optional(v.picklist(['NONE', 'START', 'END']), 'END'),
          v.description(
            'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(
      v.object({
        id: v.string(),
        classifications: v.array(
          v.object({
            id: v.string(),
            input: v.optional(
              v.pipe(v.string(), v.description('The input text that was classified')),
            ),
            prediction: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The predicted label for the associated query (only filled for single-label models)',
                ),
                v.metadata({ deprecated: true }),
              ),
            ),
            predictions: v.pipe(
              v.array(v.string()),
              v.description(
                'An array containing the predicted labels for the associated query (only filled for single-label classification)',
              ),
            ),
            confidence: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'The confidence score for the top predicted class (only filled for single-label classification)',
                ),
                v.metadata({ deprecated: true }),
              ),
            ),
            confidences: v.pipe(
              v.array(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              ),
              v.description(
                'An array containing the confidence scores of all the predictions in the same order',
              ),
            ),
            labels: v.pipe(
              v.record(
                v.string(),
                v.partial(
                  v.object({
                    confidence: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
              ),
              v.description(
                "A map containing each label and its confidence score according to the classifier. All the confidence scores add up to 1 for single-label classification. For multi-label classification the label confidences are independent of each other, so they don't have to sum up to 1.",
              ),
            ),
            classification_type: v.pipe(
              v.picklist(['single-label', 'multi-label']),
              v.description('The type of classification performed'),
            ),
          }),
        ),
        meta: v.optional(ApiMetaSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Datasets: t.procedure
    .input(
      v.partial(
        v.object({
          datasetType: v.string(),
          before: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          limit: v.number(),
          offset: v.number(),
          validationStatus: DatasetValidationStatusSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ datasets: v.array(DatasetSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Datasets: t.procedure
    .input(
      v.object({
        name: v.string(),
        type: DatasetTypeSchema,
        keep_original_file: v.optional(v.boolean()),
        skip_malformed_input: v.optional(v.boolean()),
        keep_fields: v.optional(v.array(v.string())),
        optional_fields: v.optional(v.array(v.string())),
        text_separator: v.optional(v.string()),
        csv_delimiter: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ id: v.pipe(v.string(), v.description('The dataset ID')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsUsage: t.procedure
    .output(
      v.partial(
        v.object({
          organization_usage: v.pipe(
            v.number(),
            v.description('The total number of bytes used by the organization.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^(?!usage$).*$/)) }))
    .output(v.object({ dataset: DatasetSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^(?!usage$).*$/)) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Summarize: t.procedure
    .input(
      v.object({
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(250), v.maxCodePoints(50000)),
          v.description(
            'The text to generate a summary for. Can be up to 100,000 characters long. Currently the only supported language is English.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        length: v.pipe(
          v.optional(v.picklist(['short', 'medium', 'long']), 'medium'),
          v.description(
            'One of `short`, `medium`, `long`, or `auto` defaults to `auto`. Indicates the approximate length of the summary. If `auto` is selected, the best option will be picked based on the input text.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        format: v.pipe(
          v.optional(v.picklist(['paragraph', 'bullets']), 'paragraph'),
          v.description(
            'One of `paragraph`, `bullets`, or `auto`, defaults to `auto`. Indicates the style in which the summary will be delivered - in a free form paragraph or in bullet points. If `auto` is selected, the best option will be picked based on the input text.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        model: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the model to generate the summary with. See the available [Cohere models](https://docs.cohere.com/docs/models). Smaller, "light" models are faster, while larger models will perform better.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        extractiveness: v.pipe(
          v.optional(v.picklist(['low', 'medium', 'high']), 'low'),
          v.description(
            'One of `low`, `medium`, `high`, or `auto`, defaults to `auto`. Controls how close to the original text the summary is. `high` extractiveness summaries will lean towards reusing sentences verbatim, while `low` extractiveness summaries will tend to paraphrase more. If `auto` is selected, the best option will be picked based on the input text.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        temperature: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(5)), 0.3),
          v.description(
            'Ranges from 0 to 5. Controls the randomness of the output. Lower values tend to generate more “predictable” output, while higher values tend to generate more “creative” output. The sweet spot is typically between 0 and 1.',
          ),
          v.metadata({ writeOnly: true }),
        ),
        additional_command: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A free-form instruction for modifying how the summaries get generated. Should complete the sentence "Generate a summary _". Eg. "focusing on the next steps" or "written by Yoda"',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Generated ID for the summary')),
          summary: v.pipe(v.string(), v.description('Generated summary for the text')),
          meta: ApiMetaSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokenize: t.procedure
    .input(
      v.object({
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description(
            'The string to be tokenized, the minimum text length is 1 character, and the maximum text length is 65536 characters.',
          ),
        ),
        model: v.pipe(
          v.string(),
          v.description('The input will be tokenized by the tokenizer that is used by this model.'),
        ),
      }),
    )
    .output(
      v.object({
        tokens: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('An array of tokens, where each token is an integer.'),
        ),
        token_strings: v.array(v.string()),
        meta: v.optional(ApiMetaSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Detokenize: t.procedure
    .input(
      v.object({
        tokens: v.pipe(
          v.pipe(v.array(v.pipe(v.number(), v.integer())), v.minLength(1), v.maxLength(65536)),
          v.description('The list of tokens to be detokenized.'),
          v.metadata({ writeOnly: true }),
        ),
        model: v.pipe(
          v.string(),
          v.description(
            'An optional parameter to provide the model name. This will ensure that the detokenization is done by the tokenizer used by that model.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        text: v.pipe(v.string(), v.description('A string representing the list of tokens.')),
        meta: v.optional(ApiMetaSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(v.object({ limit: v.optional(v.number(), 30), offset: v.optional(v.number(), 0) }))
    .output(ListConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(CreateConnectorRequestSchema)
    .output(CreateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('A human-readable name for the connector.')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the connector that will be used to search for documents.'),
          ),
        ),
        excludes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of fields to exclude from the prompt (fields remain in the document).',
            ),
          ),
        ),
        oauth: v.optional(
          v.pipe(
            CreateConnectorOAuthSchema,
            v.description(
              'The OAuth 2.0 configuration for the connector. Cannot be specified if service_auth is specified.',
            ),
          ),
        ),
        active: v.optional(v.boolean(), true),
        continue_on_failure: v.optional(v.boolean(), false),
        service_auth: v.optional(
          v.pipe(
            CreateConnectorServiceAuthSchema,
            v.description(
              'The service to service authentication configuration for the connector. Cannot be specified if oauth is specified.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsIdOauthAuthorize: t.procedure
    .input(v.object({ id: v.string(), after_token_redirect: v.optional(v.string()) }))
    .output(OAuthAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModel: t.procedure
    .input(v.object({ model: v.pipe(v.string(), v.metadata({ examples: ['command-a-03-2025'] })) }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      v.partial(
        v.object({
          page_size: v.number(),
          page_token: v.string(),
          endpoint: CompatibleEndpointSchema,
          default_only: v.boolean(),
        }),
      ),
    )
    .output(ListModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckApiKey: t.procedure
    .output(
      v.object({
        valid: v.boolean(),
        organization_id: v.optional(v.string()),
        owner_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModels: t.procedure
    .input(
      v.partial(
        v.object({
          page_size: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          page_token: v.string(),
          order_by: v.string(),
        }),
      ),
    )
    .output(ListFinetunedModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinetuningFinetunedModels: t.procedure
    .input(FinetunedModelSchema)
    .output(CreateFinetunedModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetFinetunedModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FinetuningFinetunedModelsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteFinetunedModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FinetuningFinetunedModelsId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          id: v.string(),
          name: v.pipe(v.string(), v.description('FinetunedModel name (e.g. `foobar`).')),
          creator_id: v.optional(
            v.pipe(
              v.string(),
              v.description('User ID of the creator.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          organization_id: v.optional(
            v.pipe(v.string(), v.description('Organization ID.'), v.metadata({ readOnly: true })),
          ),
          settings: v.pipe(
            SettingsSchema,
            v.description('FinetunedModel settings such as dataset, hyperparameters...'),
          ),
          status: v.optional(
            v.pipe(
              StatusSchema,
              v.description('Current stage in the life-cycle of the fine-tuned model.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          created_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Creation timestamp.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          updated_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Latest update timestamp.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          completed_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp for the completed fine-tuning.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          last_used: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Deprecated: Timestamp for the latest request to this fine-tuned model.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
        v.check((input) => ['finetuned_model'].every((key) => key in input)),
      ),
    )
    .output(UpdateFinetunedModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsFinetunedModelIdEvents: t.procedure
    .input(
      v.object({
        finetuned_model_id: v.string(),
        page_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page_token: v.optional(v.string()),
        order_by: v.optional(v.string()),
      }),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics: t.procedure
    .input(
      v.object({
        finetuned_model_id: v.string(),
        page_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(ListTrainingStepMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
