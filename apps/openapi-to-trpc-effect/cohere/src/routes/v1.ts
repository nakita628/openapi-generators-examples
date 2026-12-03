import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({
            description:
              'Text input for the model to respond to.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of a compatible [Cohere model](https://docs.cohere.com/docs/models) or the ID of a [fine-tuned](https://docs.cohere.com/docs/chat-fine-tuning) model.\n\nCompatible Deployments: Cohere Platform, Private Deployments\n',
            }),
          ),
          stream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to `false`.\n\nWhen `true`, the response will be a JSON stream of events. The final event will contain the complete response, and will have an `event_type` of `"stream-end"`.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          preamble: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When specified, the default Cohere preamble will be replaced with the provided one. Preambles are a part of the prompt used to adjust the model's overall behavior and conversation style, and use the `SYSTEM` role.\n\nThe `SYSTEM` role is also used for the contents of the optional `chat_history=` parameter. When used with the `chat_history=` parameter it adds content throughout a conversation. Conversely, when used with the `preamble=` parameter it adds content at the start of the conversation only.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            }),
          ),
          chat_history: Schema.optionalKey(
            Schema.Array(MessageSchema)
              .check(Schema.isMinLength(0))
              .annotate({
                description:
                  "A list of previous messages between the user and the model, giving the model conversational context for responding to the user's `message`.\n\nEach item represents a single message in the chat history, excluding the current user turn. It has two properties: `role` and `message`. The `role` identifies the sender (`CHATBOT`, `SYSTEM`, or `USER`), while the `message` contains the text content.\n\nThe chat_history parameter should not be used for `SYSTEM` messages in most cases. Instead, to add a `SYSTEM` role message at the beginning of a conversation, the `preamble` parameter should be used.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
              }),
          ),
          conversation_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An alternative to `chat_history`.\n\nProviding a `conversation_id` creates or resumes a persisted conversation with the specified ID. The ID can be any non empty string.\n\nCompatible Deployments: Cohere Platform\n',
            }),
          ),
          prompt_truncation: Schema.optionalKey(
            Schema.Literals(['OFF', 'AUTO', 'AUTO_PRESERVE_ORDER']).annotate({
              description:
                'Defaults to `AUTO` when `connectors` are specified and `OFF` in all other cases.\n\nDictates how the prompt will be constructed.\n\nWith `prompt_truncation` set to "AUTO", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be changed and ranked by relevance.\n\nWith `prompt_truncation` set to "AUTO_PRESERVE_ORDER", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be preserved as they are inputted into the API.\n\nWith `prompt_truncation` set to "OFF", no elements will be dropped. If the sum of the inputs exceeds the model\'s context length limit, a `TooManyTokens` error will be returned.\n\nCompatible Deployments:\n - AUTO: Cohere Platform Only\n - AUTO_PRESERVE_ORDER: Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          connectors: Schema.optionalKey(
            Schema.Array(ChatConnectorSchema)
              .check(Schema.isMinLength(0))
              .annotate({
                description:
                  'Accepts `{"id": "web-search"}`, and/or the `"id"` for a custom [connector](https://docs.cohere.com/docs/connectors), if you\'ve [created](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) one.\n\nWhen specified, the model\'s reply will be enriched with information found by querying each of the connectors (RAG).\n\nCompatible Deployments: Cohere Platform\n',
                jsonSchemaDeprecated: true,
              }),
          ),
          search_queries_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Defaults to `false`.\n\nWhen `true`, the response will only contain a list of generated search queries, but no search will take place, and no reply from the model to the user's `message` will be generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
              jsonSchemaDeprecated: true,
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Array(ChatDocumentSchema).annotate({
              description:
                'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is a string-string dictionary.\n\nExample:\n```\n[\n  { "title": "Tall penguins", "text": "Emperor penguins are the tallest." },\n  { "title": "Penguin habitats", "text": "Emperor penguins only live in Antarctica." },\n]\n```\n\nKeys and values from each document will be serialized to a string and passed to the model. The resulting generation will include citations that reference some of these documents.\n\nSome suggested keys are "text", "author", and "date". For better generation quality, it is recommended to keep the total word count of the strings in the dictionary to under 300 words.\n\nAn `id` field (string) can be optionally supplied to identify the document in the citations. This field will not be passed to the model.\n\nAn `_excludes` field (array of strings) can be optionally supplied to omit some key-value pairs from being shown to the model. The omitted fields will still show up in the citation object. The "_excludes" field will not be passed to the model.\n\nSee [\'Document Mode\'](https://docs.cohere.com/docs/retrieval-augmented-generation-rag#document-mode) in the guide for more information.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          citation_quality: Schema.optionalKey(
            Schema.Literals(['ENABLED', 'DISABLED', 'FAST', 'ACCURATE', 'OFF']).annotate({
              description:
                'Defaults to `"enabled"`.\nCitations are enabled by default for models that support it, but can be turned off by setting `"type": "disabled"`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          temperature: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({
              description:
                'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          max_tokens: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          max_input_tokens: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of input tokens to send to the model. If not specified, `max_input_tokens` is the model's context length limit minus a small buffer.\n\nInput will be truncated according to the `prompt_truncation` parameter.\n\nCompatible Deployments: Cohere Platform\n",
              writeOnly: true,
            }),
          ),
          k: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          p: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0.01),
            Schema.isLessThanOrEqualTo(0.99),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.75)))
            .annotate({
              description:
                'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          seed: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ).annotate({
              description:
                'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          stop_sequences: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          frequency_penalty: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          presence_penalty: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              writeOnly: true,
            }),
          ),
          raw_prompting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, the user's prompt will be sent to the model without\nany pre-processing.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(ToolSchema)
              .check(Schema.isMinLength(0))
              .annotate({
                description:
                  'A list of available tools (functions) that the model may suggest invoking before producing a text response.\n\nWhen `tools` is passed (without `tool_results`), the `text` field in the response will be `""` and the `tool_calls` field in the response will be populated with a list of tool calls that need to be made. If no calls need to be made, the `tool_calls` array will be empty.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              }),
          ),
          tool_results: Schema.optionalKey(
            Schema.Array(ToolResultSchema)
              .check(Schema.isMinLength(0))
              .annotate({
                description:
                  'A list of results from invoking tools recommended by the model in the previous chat turn. Results are used to produce a text response and will be referenced in citations. When using `tool_results`, `tools` must be passed as well.\nEach tool_result contains information about how it was invoked, as well as a list of outputs in the form of dictionaries.\n\n**Note**: `outputs` must be a list of objects. If your tool returns a single object (eg `{"status": 200}`), make sure to wrap it in a list.\n```\ntool_results = [\n  {\n    "call": {\n      "name": <tool name>,\n      "parameters": {\n        <param name>: <param value>\n      }\n    },\n    "outputs": [{\n      <key>: <value>\n    }]\n  },\n  ...\n]\n```\n**Note**: Chat calls with `tool_results` should not be included in the Chat history to avoid duplication of the message text.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
              }),
          ),
          force_single_step: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Forces the chat to be single step. Defaults to `false`.',
            }),
          ),
          response_format: Schema.optionalKey(ResponseFormatSchema),
          safety_mode: Schema.optionalKey(
            Schema.Literals(['CONTEXTUAL', 'STRICT', 'NONE']).annotate({
              description:
                'Used to select the [safety instruction](https://docs.cohere.com/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `NONE` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools`, `tool_results` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([NonStreamedChatResponseSchema, StreamedChatResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Generate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt: Schema.String.annotate({
            description:
              'The input text that serves as the starting point for generating the response.\nNote: The prompt will be pre-processed and modified before reaching the model.\n',
            jsonSchemaExamples: ['Please explain to me how LLMs work'],
            writeOnly: true,
          }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the model to generate with. See the available [Cohere models](https://docs.cohere.com/docs/models).\nSmaller, "light" models are faster, while larger models will perform better. [Custom models](https://docs.cohere.com/docs/training-custom-models) can also be supplied with their full ID.',
              writeOnly: true,
            }),
          ),
          num_generations: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The maximum number of generations that will be returned. Defaults to `1`, min value of `1`, max value of `5`.\n',
              writeOnly: true,
            }),
          ),
          stream: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When `true`, the response will be a JSON stream of events. Streaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nThe final event will contain the complete response, and will contain an `is_finished` field set to `true`. The event will also contain a `finish_reason`, which can be one of the following:\n- `COMPLETE` - the model sent back a finished reply\n- `MAX_TOKENS` - the reply was cut off because the model reached the maximum number of tokens for its context length\n- `ERROR` - something went wrong when generating the reply\n- `ERROR_TOXIC` - the model generated a reply that was deemed toxic\n',
            }),
          ),
          max_tokens: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nThis parameter is off by default, and if it's not specified, the model will continue generating until it emits an EOS completion token. See [BPE Tokens](/bpe-tokens-wiki) for more details.\n\nCan only be set to `0` if `return_likelihoods` is set to `ALL` to get the likelihood of the prompt.\n",
              writeOnly: true,
            }),
          ),
          truncate: Schema.Literals(['NONE', 'START', 'END'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('END')))
            .annotate({
              description:
                'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
              writeOnly: true,
            }),
          temperature: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'A non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations. See [Temperature](/temperature-wiki) for more details.\nDefaults to `0.75`, min value of `0.0`, max value of `5.0`.\n',
              writeOnly: true,
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(18446744073709552000),
            ).annotate({
              description:
                'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
            }),
          ),
          preset: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Identifier of a custom preset. A preset is a combination of parameters, such as prompt, temperature etc. You can create presets in the [playground](https://dashboard.cohere.com/playground/generate).\nWhen a preset is specified, the `prompt` parameter becomes optional, and any included parameters will override the preset's parameters.\n",
              jsonSchemaExamples: ['my-preset-a58sbd'],
              writeOnly: true,
            }),
          ),
          end_sequences: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The generated text will be cut at the beginning of the earliest occurrence of an end sequence. The sequence will be excluded from the text.',
              writeOnly: true,
            }),
          ),
          stop_sequences: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The generated text will be cut at the end of the earliest occurrence of a stop sequence. The sequence will be included the text.',
              writeOnly: true,
            }),
          ),
          k: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
              writeOnly: true,
            }),
          ),
          p: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
              writeOnly: true,
            }),
          ),
          frequency_penalty: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Used to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
              writeOnly: true,
            }),
          ),
          presence_penalty: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nCan be used to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
              writeOnly: true,
            }),
          ),
          return_likelihoods: Schema.Literals(['GENERATION', 'ALL', 'NONE'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('NONE')))
            .annotate({
              description:
                'One of `GENERATION|NONE` to specify how and if the token likelihoods are returned with the response. Defaults to `NONE`.\n\nIf `GENERATION` is selected, the token likelihoods will only be provided for generated text.\n\nWARNING: `ALL` is deprecated, and will be removed in a future release.',
            }),
          raw_prompting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, the user's prompt will be sent to the model without any pre-processing.",
            }),
          ),
        }).annotate({ writeOnly: true }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Embed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          texts: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ writeOnly: true }))
              .check(Schema.isMinLength(1), Schema.isMaxLength(96))
              .annotate({
                description:
                  'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
                writeOnly: true,
              }),
          ),
          images: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ writeOnly: true }))
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
              writeOnly: true,
            }),
          ),
          input_type: Schema.optionalKey(EmbedInputTypeSchema),
          embedding_types: Schema.optionalKey(
            Schema.Array(EmbeddingTypeSchema).annotate({
              description:
                'Specifies the types of embeddings you want to get back. Not required and default is None, which returns the Embed Floats response type. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.',
              writeOnly: true,
            }),
          ),
          truncate: Schema.Literals(['NONE', 'START', 'END'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('END')))
            .annotate({
              description:
                'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
              writeOnly: true,
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = EmbedFloatsResponseSchema
            const M1 = Schema.Struct({ response_type: Schema.Literal('embeddings_floats') })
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = EmbedByTypeResponseSchema
            const M1 = Schema.Struct({ response_type: Schema.Literal('embeddings_by_type') })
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
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmbedJobs: t.procedure
    .output(Schema.toStandardSchemaV1(ListEmbedJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedJobs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEmbedJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEmbedJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmbedJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmbedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedJobsIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Rerank: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
            }),
          ),
          query: Schema.String.annotate({ description: 'The search query' }),
          documents: Schema.Array(Schema.Union([Schema.String, RerankDocumentSchema])).annotate({
            description:
              'A list of document objects or strings to rerank.\nIf a document is provided the text fields is required and all other fields will be preserved in the response.\n\nThe total max chunks (length of documents * max_chunks_per_doc) must be less than 10000.\n\nWe recommend a maximum of 1,000 documents for optimal endpoint performance.',
          }),
          top_n: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'The number of most relevant documents or indices to return, defaults to the length of the documents',
            }),
          ),
          rank_fields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "If a JSON object is provided, you can specify which keys you would like to have considered for reranking. The model will rerank based on order of the fields passed in (i.e. rank_fields=['title','author','text'] will rerank using the values in title, author, text  sequentially. If the length of title, author, and text exceeds the context length of the model, the chunking will not re-consider earlier fields). If not provided, the model will use the default text field for ranking.",
            }),
          ),
          return_documents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '- If false, returns results without the doc text - the api will return a list of {index, relevance score} where index is inferred from the list passed into the request.\n- If true, returns results with the doc text passed in - the api will return an ordered list of {index, text, relevance score} where index + text refers to the list passed into the request.',
          }),
          max_chunks_per_doc: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description: 'The maximum number of chunks to produce internally from a document',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          results: Schema.Array(
            Schema.Struct({
              document: Schema.optionalKey(
                Schema.Struct({
                  text: Schema.String.annotate({
                    description: 'The text of the document to rerank',
                  }),
                }).annotate({
                  description:
                    'If `return_documents` is set as `false` this will return none, if `true` it will return the documents passed in',
                }),
              ),
              index: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
              }),
              relevance_score: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description:
                  'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
              }),
            }),
          ).annotate({ description: 'An ordered list of ranked documents' }),
          meta: Schema.optionalKey(ApiMetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Classify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inputs: Schema.Array(Schema.String.annotate({ writeOnly: true }))
            .check(Schema.isMaxLength(96))
            .annotate({
              description:
                'A list of up to 96 texts to be classified. Each one must be a non-empty string.\nThere is, however, no consistent, universal limit to the length a particular input can be. We perform classification on the first `x` tokens of each input, and `x` varies depending on which underlying model is powering classification. The maximum token length for each model is listed in the "max tokens" column [here](https://docs.cohere.com/docs/models).\nNote: by default the `truncate` parameter is set to `END`, so tokens exceeding the limit will be automatically dropped. This behavior can be disabled by setting `truncate` to `NONE`, which will result in validation errors for longer texts.',
              writeOnly: true,
            }),
          examples: Schema.optionalKey(
            Schema.Array(ClassifyExampleSchema)
              .check(Schema.isMaxLength(2500))
              .annotate({
                description:
                  'An array of examples to provide context to the model. Each example is a text string and its associated label/class. Each unique label requires at least 2 examples associated with it; the maximum number of examples is 2500, and each example has a maximum length of 512 tokens. The values should be structured as `{text: "...",label: "..."}`.\nNote: [Fine-tuned Models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don\'t require the `examples` parameter to be passed in explicitly.',
                writeOnly: true,
              }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of a [Fine-tuned](https://docs.cohere.com/v2/docs/classify-starting-the-training) Classify model',
              writeOnly: true,
            }),
          ),
          preset: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of a custom playground preset. You can create presets in the [playground](https://dashboard.cohere.com/playground). If you use a preset, all other parameters become optional, and any included parameters will override the preset's parameters.",
              jsonSchemaExamples: ['my-preset-a58sbd'],
              jsonSchemaDeprecated: true,
              writeOnly: true,
            }),
          ),
          truncate: Schema.Literals(['NONE', 'START', 'END'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('END')))
            .annotate({
              description:
                'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
              writeOnly: true,
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          classifications: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              input: Schema.optionalKey(
                Schema.String.annotate({ description: 'The input text that was classified' }),
              ),
              prediction: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The predicted label for the associated query (only filled for single-label models)',
                  jsonSchemaDeprecated: true,
                }),
              ),
              predictions: Schema.Array(Schema.String).annotate({
                description:
                  'An array containing the predicted labels for the associated query (only filled for single-label classification)',
              }),
              confidence: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The confidence score for the top predicted class (only filled for single-label classification)',
                  jsonSchemaDeprecated: true,
                }),
              ),
              confidences: Schema.Array(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ).annotate({
                description:
                  'An array containing the confidence scores of all the predictions in the same order',
              }),
              labels: Schema.Record(
                Schema.String,
                Schema.Struct({
                  confidence: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isBetween({
                        minimum: -3.4028234663852886e38,
                        maximum: 3.4028234663852886e38,
                      }),
                    ),
                  ),
                }),
              ).annotate({
                description:
                  "A map containing each label and its confidence score according to the classifier. All the confidence scores add up to 1 for single-label classification. For multi-label classification the label confidences are independent of each other, so they don't have to sum up to 1.",
              }),
              classification_type: Schema.Literals(['single-label', 'multi-label']).annotate({
                description: 'The type of classification performed',
              }),
            }),
          ),
          meta: Schema.optionalKey(ApiMetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Datasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetType: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.optionalKey(Schema.Number),
          offset: Schema.optionalKey(Schema.Number),
          validationStatus: Schema.optionalKey(DatasetValidationStatusSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ datasets: Schema.optionalKey(Schema.Array(DatasetSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Datasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          type: DatasetTypeSchema,
          keep_original_file: Schema.optionalKey(Schema.Boolean),
          skip_malformed_input: Schema.optionalKey(Schema.Boolean),
          keep_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          optional_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          text_separator: Schema.optionalKey(Schema.String),
          csv_delimiter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The dataset ID' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsUsage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_usage: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The total number of bytes used by the organization.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatasetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^(?!usage$).*$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ dataset: DatasetSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DatasetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^(?!usage$).*$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Summarize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 250, {
              expected: 'a string of at least 250 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50000, {
              expected: 'a string of at most 50000 characters',
            }),
          ).annotate({
            description:
              'The text to generate a summary for. Can be up to 100,000 characters long. Currently the only supported language is English.',
            writeOnly: true,
          }),
          length: Schema.Literals(['short', 'medium', 'long'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('medium')))
            .annotate({
              description:
                'One of `short`, `medium`, `long`, or `auto` defaults to `auto`. Indicates the approximate length of the summary. If `auto` is selected, the best option will be picked based on the input text.',
              writeOnly: true,
            }),
          format: Schema.Literals(['paragraph', 'bullets'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('paragraph')))
            .annotate({
              description:
                'One of `paragraph`, `bullets`, or `auto`, defaults to `auto`. Indicates the style in which the summary will be delivered - in a free form paragraph or in bullet points. If `auto` is selected, the best option will be picked based on the input text.',
              writeOnly: true,
            }),
          model: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the model to generate the summary with. See the available [Cohere models](https://docs.cohere.com/docs/models). Smaller, "light" models are faster, while larger models will perform better.',
              writeOnly: true,
            }),
          ),
          extractiveness: Schema.Literals(['low', 'medium', 'high'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('low')))
            .annotate({
              description:
                'One of `low`, `medium`, `high`, or `auto`, defaults to `auto`. Controls how close to the original text the summary is. `high` extractiveness summaries will lean towards reusing sentences verbatim, while `low` extractiveness summaries will tend to paraphrase more. If `auto` is selected, the best option will be picked based on the input text.',
              writeOnly: true,
            }),
          temperature: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.3)))
            .annotate({
              description:
                'Ranges from 0 to 5. Controls the randomness of the output. Lower values tend to generate more “predictable” output, while higher values tend to generate more “creative” output. The sweet spot is typically between 0 and 1.',
              writeOnly: true,
            }),
          additional_command: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A free-form instruction for modifying how the summaries get generated. Should complete the sentence "Generate a summary _". Eg. "focusing on the next steps" or "written by Yoda"',
              writeOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Generated ID for the summary' }),
          ),
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: 'Generated summary for the text' }),
          ),
          meta: Schema.optionalKey(ApiMetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokenize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({
            description:
              'The string to be tokenized, the minimum text length is 1 character, and the maximum text length is 65536 characters.',
          }),
          model: Schema.String.annotate({
            description: 'The input will be tokenized by the tokenizer that is used by this model.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'An array of tokens, where each token is an integer.',
          }),
          token_strings: Schema.Array(Schema.String),
          meta: Schema.optionalKey(ApiMetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Detokenize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.Array(Schema.Number.check(Schema.isInt()))
            .check(Schema.isMinLength(1), Schema.isMaxLength(65536))
            .annotate({ description: 'The list of tokens to be detokenized.', writeOnly: true }),
          model: Schema.String.annotate({
            description:
              'An optional parameter to provide the model name. This will ensure that the detokenization is done by the tokenizer used by that model.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({
            description: 'A string representing the list of tokens.',
          }),
          meta: Schema.optionalKey(ApiMetaSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          offset: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListConnectorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConnectorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'A human-readable name for the connector.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the connector that will be used to search for documents.',
            }),
          ),
          excludes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of fields to exclude from the prompt (fields remain in the document).',
            }),
          ),
          oauth: Schema.optionalKey(
            CreateConnectorOAuthSchema.annotate({
              description:
                'The OAuth 2.0 configuration for the connector. Cannot be specified if service_auth is specified.',
            }),
          ),
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          continue_on_failure: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          service_auth: Schema.optionalKey(
            CreateConnectorServiceAuthSchema.annotate({
              description:
                'The service to service authentication configuration for the connector. Cannot be specified if oauth is specified.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsIdOauthAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          after_token_redirect: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthAuthorizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({ jsonSchemaExamples: ['command-a-03-2025'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetModelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(Schema.Number),
          page_token: Schema.optionalKey(Schema.String),
          endpoint: Schema.optionalKey(CompatibleEndpointSchema),
          default_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckApiKey: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          valid: Schema.Boolean,
          organization_id: Schema.optionalKey(Schema.String),
          owner_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page_token: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFinetunedModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinetuningFinetunedModels: t.procedure
    .input(Schema.toStandardSchemaV1(FinetunedModelSchema))
    .output(Schema.toStandardSchemaV1(CreateFinetunedModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetFinetunedModelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FinetuningFinetunedModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteFinetunedModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FinetuningFinetunedModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            name: Schema.String.annotate({ description: 'FinetunedModel name (e.g. `foobar`).' }),
            creator_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'User ID of the creator.', readOnly: true }),
            ),
            organization_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Organization ID.', readOnly: true }),
            ),
            settings: SettingsSchema.annotate({
              description: 'FinetunedModel settings such as dataset, hyperparameters...',
            }),
            status: Schema.optionalKey(
              StatusSchema.annotate({
                description: 'Current stage in the life-cycle of the fine-tuned model.',
                readOnly: true,
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Creation timestamp.', readOnly: true }),
            ),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Latest update timestamp.', readOnly: true }),
            ),
            completed_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Timestamp for the completed fine-tuning.',
                readOnly: true,
              }),
            ),
            last_used: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Deprecated: Timestamp for the latest request to this fine-tuned model.',
                readOnly: true,
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['finetuned_model'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFinetunedModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsFinetunedModelIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          finetuned_model_id: Schema.String,
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page_token: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          finetuned_model_id: Schema.String,
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTrainingStepMetricsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
