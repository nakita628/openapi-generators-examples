import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApiMetaSchema,
  BatchSchema,
  CancelBatchResponseSchema,
  ChatConnectorSchema,
  ChatDocumentSchema,
  ChatMessagesSchema,
  ChatResponseV2Schema,
  CitationOptionsSchema,
  ClassifyExampleSchema,
  CompatibleEndpointSchema,
  CreateBatchResponseSchema,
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
  DocumentSchema,
  EmbedByTypeResponseSchema,
  EmbedFloatsResponseSchema,
  EmbedInputSchema,
  EmbedInputTypeSchema,
  EmbedJobSchema,
  EmbeddingTypeSchema,
  FinetunedModelSchema,
  GenerationSchema,
  GetBatchResponseSchema,
  GetConnectorResponseSchema,
  GetFinetunedModelResponseSchema,
  GetModelResponseSchema,
  ListBatchesResponseSchema,
  ListConnectorsResponseSchema,
  ListEmbedJobResponseSchema,
  ListEventsResponseSchema,
  ListFinetunedModelsResponseSchema,
  ListModelsResponseSchema,
  ListTrainingStepMetricsResponseSchema,
  MessageSchema,
  NonStreamedChatResponseSchema,
  OAuthAuthorizeResponseSchema,
  ParseDocumentSchema,
  ParseOutputFormatSchema,
  ParseResponseSchema,
  RerankDocumentSchema,
  RerankRelevantSpanResponseSchema,
  RerankRelevantSpansSchema,
  ResponseFormatSchema,
  ResponseFormatV2Schema,
  SettingsSchema,
  StatusSchema,
  StreamedChatResponseSchema,
  StreamedChatResponseV2Schema,
  ThinkingSchema,
  ToolResultSchema,
  ToolSchema,
  ToolV2Schema,
  UpdateConnectorResponseSchema,
  UpdateFinetunedModelResponseSchema,
} from './components'

export const contract = {
  postV1Chat: oc
    .route({
      method: 'POST',
      path: '/v1/chat',
      summary: 'Chat API (v1)',
      description:
        'Generates a text response to a user message.\nTo learn how to use the Chat API and RAG follow our [Text Generation guides](https://docs.cohere.com/docs/chat-api).\n',
    })
    .input(
      type({
        message: type('string').describe(
          'Text input for the model to respond to.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'model?': type('string').describe(
          'The name of a compatible [Cohere model](https://docs.cohere.com/docs/models) or the ID of a [fine-tuned](https://docs.cohere.com/docs/chat-fine-tuning) model.\n\nCompatible Deployments: Cohere Platform, Private Deployments\n',
        ),
        'stream?': type('boolean').describe(
          'Defaults to `false`.\n\nWhen `true`, the response will be a JSON stream of events. The final event will contain the complete response, and will have an `event_type` of `"stream-end"`.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'preamble?': type('string').describe(
          "When specified, the default Cohere preamble will be replaced with the provided one. Preambles are a part of the prompt used to adjust the model's overall behavior and conversation style, and use the `SYSTEM` role.\n\nThe `SYSTEM` role is also used for the contents of the optional `chat_history=` parameter. When used with the `chat_history=` parameter it adds content throughout a conversation. Conversely, when used with the `preamble=` parameter it adds content at the start of the conversation only.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        ),
        'chat_history?': type(type(MessageSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            "A list of previous messages between the user and the model, giving the model conversational context for responding to the user's `message`.\n\nEach item represents a single message in the chat history, excluding the current user turn. It has two properties: `role` and `message`. The `role` identifies the sender (`CHATBOT`, `SYSTEM`, or `USER`), while the `message` contains the text content.\n\nThe chat_history parameter should not be used for `SYSTEM` messages in most cases. Instead, to add a `SYSTEM` role message at the beginning of a conversation, the `preamble` parameter should be used.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
          ),
        'conversation_id?': type('string').describe(
          'An alternative to `chat_history`.\n\nProviding a `conversation_id` creates or resumes a persisted conversation with the specified ID. The ID can be any non empty string.\n\nCompatible Deployments: Cohere Platform\n',
        ),
        'prompt_truncation?': type("'OFF' | 'AUTO' | 'AUTO_PRESERVE_ORDER'").describe(
          'Defaults to `AUTO` when `connectors` are specified and `OFF` in all other cases.\n\nDictates how the prompt will be constructed.\n\nWith `prompt_truncation` set to "AUTO", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be changed and ranked by relevance.\n\nWith `prompt_truncation` set to "AUTO_PRESERVE_ORDER", some elements from `chat_history` and `documents` will be dropped in an attempt to construct a prompt that fits within the model\'s context length limit. During this process the order of the documents and chat history will be preserved as they are inputted into the API.\n\nWith `prompt_truncation` set to "OFF", no elements will be dropped. If the sum of the inputs exceeds the model\'s context length limit, a `TooManyTokens` error will be returned.\n\nCompatible Deployments:\n - AUTO: Cohere Platform Only\n - AUTO_PRESERVE_ORDER: Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'connectors?': type(type(ChatConnectorSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            'Accepts `{"id": "web-search"}`, and/or the `"id"` for a custom [connector](https://docs.cohere.com/docs/connectors), if you\'ve [created](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) one.\n\nWhen specified, the model\'s reply will be enriched with information found by querying each of the connectors (RAG).\n\nCompatible Deployments: Cohere Platform\n',
          ),
        'search_queries_only?': type('boolean').describe(
          "Defaults to `false`.\n\nWhen `true`, the response will only contain a list of generated search queries, but no search will take place, and no reply from the model to the user's `message` will be generated.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        ),
        'documents?': type(ChatDocumentSchema)
          .array()
          .describe(
            'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is a string-string dictionary.\n\nExample:\n```\n[\n  { "title": "Tall penguins", "text": "Emperor penguins are the tallest." },\n  { "title": "Penguin habitats", "text": "Emperor penguins only live in Antarctica." },\n]\n```\n\nKeys and values from each document will be serialized to a string and passed to the model. The resulting generation will include citations that reference some of these documents.\n\nSome suggested keys are "text", "author", and "date". For better generation quality, it is recommended to keep the total word count of the strings in the dictionary to under 300 words.\n\nAn `id` field (string) can be optionally supplied to identify the document in the citations. This field will not be passed to the model.\n\nAn `_excludes` field (array of strings) can be optionally supplied to omit some key-value pairs from being shown to the model. The omitted fields will still show up in the citation object. The "_excludes" field will not be passed to the model.\n\nSee [\'Document Mode\'](https://docs.cohere.com/docs/retrieval-augmented-generation-rag#document-mode) in the guide for more information.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'citation_quality?': type("'ENABLED' | 'DISABLED' | 'FAST' | 'ACCURATE' | 'OFF'").describe(
          'Defaults to `"enabled"`.\nCitations are enabled by default for models that support it, but can be turned off by setting `"type": "disabled"`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'temperature?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(1)
          .describe(
            'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'max_tokens?': type('number.integer').describe(
          'The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'max_input_tokens?': type('number.integer').describe(
          "The maximum number of input tokens to send to the model. If not specified, `max_input_tokens` is the model's context length limit minus a small buffer.\n\nInput will be truncated according to the `prompt_truncation` parameter.\n\nCompatible Deployments: Cohere Platform\n",
        ),
        'k?': type('number.integer >= 0 & number.integer <= 500').describe(
          'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'p?': type('number >= 0.01 & number <= 0.99').describe(
          'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 18446744073709552000').describe(
          'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'stop_sequences?': type('string[]').describe(
          'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'frequency_penalty?': type('number').describe(
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'presence_penalty?': type('number').describe(
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'raw_prompting?': type('boolean').describe(
          "When enabled, the user's prompt will be sent to the model without\nany pre-processing.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n",
        ),
        'tools?': type(type(ToolSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            'A list of available tools (functions) that the model may suggest invoking before producing a text response.\n\nWhen `tools` is passed (without `tool_results`), the `text` field in the response will be `""` and the `tool_calls` field in the response will be populated with a list of tool calls that need to be made. If no calls need to be made, the `tool_calls` array will be empty.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'tool_results?': type(type(ToolResultSchema).array())
          .and(type('unknown[] >= 0'))
          .describe(
            'A list of results from invoking tools recommended by the model in the previous chat turn. Results are used to produce a text response and will be referenced in citations. When using `tool_results`, `tools` must be passed as well.\nEach tool_result contains information about how it was invoked, as well as a list of outputs in the form of dictionaries.\n\n**Note**: `outputs` must be a list of objects. If your tool returns a single object (eg `{"status": 200}`), make sure to wrap it in a list.\n```\ntool_results = [\n  {\n    "call": {\n      "name": <tool name>,\n      "parameters": {\n        <param name>: <param value>\n      }\n    },\n    "outputs": [{\n      <key>: <value>\n    }]\n  },\n  ...\n]\n```\n**Note**: Chat calls with `tool_results` should not be included in the Chat history to avoid duplication of the message text.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
          ),
        'force_single_step?': type('boolean').describe(
          'Forces the chat to be single step. Defaults to `false`.',
        ),
        'response_format?': ResponseFormatSchema,
        'safety_mode?': type("'CONTEXTUAL' | 'STRICT' | 'NONE'").describe(
          'Used to select the [safety instruction](https://docs.cohere.com/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `NONE` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools`, `tool_results` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
      }),
    )
    .output(type(NonStreamedChatResponseSchema).or(StreamedChatResponseSchema)),
  postV2Chat: oc
    .route({
      method: 'POST',
      path: '/v2/chat',
      summary: 'Chat API (v2)',
      description:
        'Generates a text response to a user message and streams it down, token by token. To learn how to use the Chat API with streaming follow our [Text Generation guides](https://docs.cohere.com/v2/docs/chat-api).\n\nFollow the [Migration Guide](https://docs.cohere.com/v2/docs/migrating-v1-to-v2) for instructions on moving from API v1 to API v2.\n',
    })
    .input(
      type({
        'stream?': type('boolean').describe(
          'Defaults to `false`.\n\nWhen `true`, the response will be a SSE stream of events.\n\nStreaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n',
        ),
        model: type('string').describe(
          'The name of a compatible [Cohere model](https://docs.cohere.com/v2/docs/models).',
        ),
        messages: ChatMessagesSchema,
        'tools?': type(ToolV2Schema)
          .array()
          .describe(
            "A list of tools (functions) available to the model. The model response may contain 'tool_calls' to the specified tools.\n\nLearn more in the [Tool Use guide](https://docs.cohere.com/docs/tools).\n",
          ),
        'strict_tools?': type('boolean').describe(
          'When set to `true`, tool calls in the Assistant message will be forced to follow the tool definition strictly. Learn more in the [Structured Outputs (Tools) guide](https://docs.cohere.com/docs/structured-outputs-json#structured-outputs-tools).\n\n**Note**: The first few requests with a new set of tools will take longer to process.\n',
        ),
        'documents?': type(type('string').or(DocumentSchema))
          .array()
          .describe(
            'A list of relevant documents that the model can cite to generate a more accurate reply. Each document is either a string or document object with content and metadata.\n',
          ),
        'citation_options?': CitationOptionsSchema,
        'response_format?': ResponseFormatV2Schema,
        'safety_mode?': type("'CONTEXTUAL' | 'STRICT' | 'OFF'").describe(
          'Used to select the [safety instruction](https://docs.cohere.com/v2/docs/safety-modes) inserted into the prompt. Defaults to `CONTEXTUAL`.\nWhen `OFF` is specified, the safety instruction will be omitted.\n\nSafety modes are not yet configurable in combination with `tools` and `documents` parameters.\n\n**Note**: This parameter is only compatible newer Cohere models, starting with [Command R 08-2024](https://docs.cohere.com/docs/command-r#august-2024-release) and [Command R+ 08-2024](https://docs.cohere.com/docs/command-r-plus#august-2024-release).\n\n**Note**: [`command-r7b-12-2024`](https://docs.cohere.com/v2/docs/command-r7b) and newer models only support `"CONTEXTUAL"` and `"STRICT"` modes.\n',
        ),
        'max_tokens?': type('number.integer').describe(
          'The maximum number of output tokens the model will generate in the response. If not set, `max_tokens` defaults to the model\'s maximum output token limit. You can find the maximum output token limits for each model in the [model documentation](https://docs.cohere.com/docs/models).\n\n**Note**: Setting a low value may result in incomplete generations. In such cases, the `finish_reason` field in the response will be set to `"MAX_TOKENS"`.\n\n**Note**: If `max_tokens` is set higher than the model\'s maximum output token limit, the generation will be capped at that model-specific maximum limit.\n',
        ),
        'stop_sequences?': type('string[]').describe(
          'A list of up to 5 strings that the model will use to stop generation. If the model generates a string that matches any of the strings in the list, it will stop generating tokens and return the generated text up to that point not including the stop sequence.\n',
        ),
        'temperature?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0)
          .atMost(1)
          .describe(
            'Defaults to `0.3`.\n\nA non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations, and higher temperatures mean more random generations.\n\nRandomness can be further maximized by increasing the  value of the `p` parameter.\n',
          ),
        'seed?': type('number.integer >= 0 & number.integer <= 18446744073709552000').describe(
          'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\n',
        ),
        'frequency_penalty?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n',
          ),
        'presence_penalty?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\nUsed to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n',
          ),
        'k?': type('number.integer >= 0 & number.integer <= 500').describe(
          'Ensures that only the top `k` most likely tokens are considered for generation at each step. When `k` is set to `0`, k-sampling is disabled.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
        ),
        'p?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0.01)
          .atMost(0.99)
          .describe(
            'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
          ),
        'logprobs?': type('boolean').describe(
          'Defaults to `false`. When set to `true`, the log probabilities of the generated tokens will be included in the response.\n',
        ),
        'tool_choice?': type("'REQUIRED' | 'NONE'").describe(
          "Used to control whether or not the model will be forced to use a tool when answering. When `REQUIRED` is specified, the model will be forced to use at least one of the user-defined tools, and the `tools` parameter must be passed in the request.\nWhen `NONE` is specified, the model will be forced **not** to use one of the specified tools, and give a direct response.\nIf tool_choice isn't specified, then the model is free to choose whether to use the specified tools or not.\n\n**Note**: This parameter is only compatible with models [Command-r7b](https://docs.cohere.com/v2/docs/command-r7b) and newer.\n",
        ),
        'thinking?': ThinkingSchema,
        'priority?': type('number.integer >= 0 & number.integer <= 999').describe(
          'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        ),
      }),
    )
    .output(type(ChatResponseV2Schema).or(StreamedChatResponseV2Schema)),
  postV2Parse: oc
    .route({
      method: 'POST',
      path: '/v2/parse',
      summary: 'Parse API (v2)',
      description:
        'Parse a document image into structured output. Use `output_format` to select\nblocks or markdown (default).\n\nCurrently supports `document.type = image_url` only (data URI or remote http(s)\nimage URL). PDF / file URL inputs are not yet supported.\n\nImage limits: 20 MB file size; 50 megapixels or 200 MB decoded (whichever is\nexceeded first).\n',
    })
    .input(
      type({
        model: type('string').describe(
          'The name of a compatible [Cohere Parse model](https://docs.cohere.com/docs/parse).',
        ),
        document: ParseDocumentSchema,
        'output_format?': ParseOutputFormatSchema,
      }),
    )
    .output(ParseResponseSchema),
  postV1Generate: oc
    .route({
      method: 'POST',
      path: '/v1/generate',
      summary: 'Generate',
      description:
        '<Warning>\nThis API is marked as "Legacy" and is no longer maintained. Follow the [migration guide](https://docs.cohere.com/docs/migrating-from-cogenerate-to-cochat) to start using the Chat API.\n</Warning>\nGenerates realistic text conditioned on a given input.\n',
      deprecated: true,
    })
    .input(
      type({
        prompt: type('string').describe(
          'The input text that serves as the starting point for generating the response.\nNote: The prompt will be pre-processed and modified before reaching the model.\n',
        ),
        'model?': type('string').describe(
          'The identifier of the model to generate with. See the available [Cohere models](https://docs.cohere.com/docs/models).\nSmaller, "light" models are faster, while larger models will perform better. [Custom models](https://docs.cohere.com/docs/training-custom-models) can also be supplied with their full ID.',
        ),
        'num_generations?': type('number.integer').describe(
          'The maximum number of generations that will be returned. Defaults to `1`, min value of `1`, max value of `5`.\n',
        ),
        'stream?': type('boolean').describe(
          'When `true`, the response will be a JSON stream of events. Streaming is beneficial for user interfaces that render the contents of the response piece by piece, as it gets generated.\n\nThe final event will contain the complete response, and will contain an `is_finished` field set to `true`. The event will also contain a `finish_reason`, which can be one of the following:\n- `COMPLETE` - the model sent back a finished reply\n- `MAX_TOKENS` - the reply was cut off because the model reached the maximum number of tokens for its context length\n- `ERROR` - something went wrong when generating the reply\n- `ERROR_TOXIC` - the model generated a reply that was deemed toxic\n',
        ),
        'max_tokens?': type('number.integer').describe(
          "The maximum number of tokens the model will generate as part of the response. Note: Setting a low value may result in incomplete generations.\n\nThis parameter is off by default, and if it's not specified, the model will continue generating until it emits an EOS completion token. See [BPE Tokens](/bpe-tokens-wiki) for more details.\n\nCan only be set to `0` if `return_likelihoods` is set to `ALL` to get the likelihood of the prompt.\n",
        ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
        'temperature?': type('number').describe(
          'A non-negative float that tunes the degree of randomness in generation. Lower temperatures mean less random generations. See [Temperature](/temperature-wiki) for more details.\nDefaults to `0.75`, min value of `0.0`, max value of `5.0`.\n',
        ),
        'seed?': type('number.integer >= 0 & number.integer <= 18446744073709552000').describe(
          'If specified, the backend will make a best effort to sample tokens\ndeterministically, such that repeated requests with the same\nseed and parameters should return the same result. However,\ndeterminism cannot be totally guaranteed.\nCompatible Deployments: Cohere Platform, Azure, AWS Sagemaker/Bedrock, Private Deployments\n',
        ),
        'preset?': type('string').describe(
          "Identifier of a custom preset. A preset is a combination of parameters, such as prompt, temperature etc. You can create presets in the [playground](https://dashboard.cohere.com/playground/generate).\nWhen a preset is specified, the `prompt` parameter becomes optional, and any included parameters will override the preset's parameters.\n",
        ),
        'end_sequences?': type('string[]').describe(
          'The generated text will be cut at the beginning of the earliest occurrence of an end sequence. The sequence will be excluded from the text.',
        ),
        'stop_sequences?': type('string[]').describe(
          'The generated text will be cut at the end of the earliest occurrence of a stop sequence. The sequence will be included the text.',
        ),
        'k?': type('number.integer').describe(
          'Ensures only the top `k` most likely tokens are considered for generation at each step.\nDefaults to `0`, min value of `0`, max value of `500`.\n',
        ),
        'p?': type('number').describe(
          'Ensures that only the most likely tokens, with total probability mass of `p`, are considered for generation at each step. If both `k` and `p` are enabled, `p` acts after `k`.\nDefaults to `0.75`. min value of `0.01`, max value of `0.99`.\n',
        ),
        'frequency_penalty?': type('number').describe(
          'Used to reduce repetitiveness of generated tokens. The higher the value, the stronger a penalty is applied to previously present tokens, proportional to how many times they have already appeared in the prompt or prior generation.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
        ),
        'presence_penalty?': type('number').describe(
          'Defaults to `0.0`, min value of `0.0`, max value of `1.0`.\n\nCan be used to reduce repetitiveness of generated tokens. Similar to `frequency_penalty`, except that this penalty is applied equally to all tokens that have already appeared, regardless of their exact frequencies.\n\nUsing `frequency_penalty` in combination with `presence_penalty` is not supported on newer models.\n',
        ),
        'return_likelihoods?': type("'GENERATION' | 'ALL' | 'NONE'").describe(
          'One of `GENERATION|NONE` to specify how and if the token likelihoods are returned with the response. Defaults to `NONE`.\n\nIf `GENERATION` is selected, the token likelihoods will only be provided for generated text.\n\nWARNING: `ALL` is deprecated, and will be removed in a future release.',
        ),
        'raw_prompting?': type('boolean').describe(
          "When enabled, the user's prompt will be sent to the model without any pre-processing.",
        ),
      }),
    )
    .output(GenerationSchema),
  postV1Embed: oc
    .route({
      method: 'POST',
      path: '/v1/embed',
      summary: 'Embed API (v1)',
      description:
        'This endpoint returns text and image embeddings. An embedding is a list of floating point numbers that captures semantic information about the content that it represents.\n\nEmbeddings can be used to create classifiers as well as empower semantic search. To learn more about embeddings, see the embedding page.\n\nIf you want to learn more how to use the embedding model, have a look at the [Semantic Search Guide](https://docs.cohere.com/docs/semantic-search).',
    })
    .input(
      type({
        'texts?': type('string[]')
          .and(type('1 <= unknown[] <= 96'))
          .describe(
            'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
          ),
        'images?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
          ),
        'model?': type('string').describe(
          'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
        ),
        'input_type?': EmbedInputTypeSchema,
        'embedding_types?': type(EmbeddingTypeSchema)
          .array()
          .describe(
            'Specifies the types of embeddings you want to get back. Not required and default is None, which returns the Embed Floats response type. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.',
          ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
      }),
    )
    .output(
      type(type(EmbedFloatsResponseSchema).and({ response_type: "'embeddings_floats'" })).or(
        type(EmbedByTypeResponseSchema).and({ response_type: "'embeddings_by_type'" }),
      ),
    ),
  postV2Embed: oc
    .route({
      method: 'POST',
      path: '/v2/embed',
      summary: 'Embed API (v2)',
      description:
        'This endpoint returns text embeddings. An embedding is a list of floating point numbers that captures semantic information about the text that it represents.\n\nEmbeddings can be used to create text classifiers as well as empower semantic search. To learn more about embeddings, see the embedding page.\n\nIf you want to learn more how to use the embedding model, have a look at the [Semantic Search Guide](https://docs.cohere.com/docs/semantic-search).',
    })
    .input(
      type({
        'texts?': type('string[]')
          .and(type('1 <= unknown[] <= 96'))
          .describe(
            'An array of strings for the model to embed. Maximum number of texts per call is `96`.',
          ),
        'images?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'An array of image data URIs for the model to embed.\n\nThe image must be a valid [data URI](https://developer.mozilla.org/en-US/docs/Web/URI/Schemes/data). The image must be in either `image/jpeg`, `image/png`, `image/webp`, or `image/gif` format.\n\nImage embeddings are supported with Embed v3.0 and newer models.\n\nFor **Embed v3.x** models, the maximum number of images per call is `1`, and each image has a maximum size of `5MB`.\n\nFor **Embed v4.0 and newer** models, there is no limit on the number of images per call. The combined size of all images in the request must be at most `20MB`.',
          ),
        model: type('string').describe(
          'ID of one of the available [Embedding models](https://docs.cohere.com/docs/cohere-embed).',
        ),
        input_type: EmbedInputTypeSchema,
        'inputs?': type(EmbedInputSchema)
          .array()
          .describe(
            'An array of inputs for the model to embed. Maximum number of inputs per call is `96`. An input can contain a mix of text and image components.',
          ),
        'max_tokens?': type('number.integer').describe(
          'The maximum number of tokens to embed per input. If the input text is longer than this, it will be truncated according to the `truncate` parameter.',
        ),
        'output_dimension?': type('number.integer').describe(
          'The number of dimensions of the output embedding. This is only available for [`embed-v4`](https://docs.cohere.com/docs/cohere-embed) and newer models.\nFor supported dimensions, please refer to the [Embed models](https://docs.cohere.com/docs/cohere-embed) page.',
        ),
        'embedding_types?': type(EmbeddingTypeSchema)
          .array()
          .describe(
            'Specifies the types of embeddings you want to get back. Can be one or more of the following types.\n\n* `"float"`: Use this when you want to get back the default float embeddings. Supported with all Embed models.\n* `"int8"`: Use this when you want to get back signed int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"uint8"`: Use this when you want to get back unsigned int8 embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"binary"`: Use this when you want to get back signed binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"ubinary"`: Use this when you want to get back unsigned binary embeddings. Supported with Embed v3.0 and newer Embed models.\n* `"base64"`: Use this when you want to get back base64 embeddings. Supported with Embed v3.0 and newer Embed models.',
          ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\n\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\n\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
        'priority?': type('number.integer >= 0 & number.integer <= 999').describe(
          'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        ),
      }),
    )
    .output(EmbedByTypeResponseSchema),
  postV2AudioTranscriptions: oc
    .route({
      method: 'POST',
      path: '/v2/audio/transcriptions',
      tags: ['/audio/transcriptions'],
      summary: 'Create a transcription',
      description: 'Transcribe an audio file.',
      successDescription: 'A successful response.',
    })
    .output(type({ text: type('string').describe('The transcribed text.') })),
  getV2Batches: oc
    .route({
      method: 'GET',
      path: '/v2/batches',
      tags: ['/batches'],
      summary: 'List batches',
      description: 'List the batches for the current user',
      successDescription: 'A successful response.',
    })
    .input(
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': type('string'),
        'order_by?': type('string'),
      }),
    )
    .output(ListBatchesResponseSchema),
  postV2Batches: oc
    .route({
      method: 'POST',
      path: '/v2/batches',
      tags: ['/batches'],
      summary: 'Create a batch',
      description: 'Creates and executes a batch from an uploaded dataset of requests',
      successDescription: 'A successful response.',
    })
    .input(BatchSchema)
    .output(CreateBatchResponseSchema),
  getV2BatchesId: oc
    .route({
      method: 'GET',
      path: '/v2/batches/{id}',
      tags: ['/batches'],
      summary: 'Retrieve a batch',
      description: 'Retrieves a batch',
      successDescription: 'A successful response.',
    })
    .input(type({ id: type('string') }))
    .output(GetBatchResponseSchema),
  postV2BatchesIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/batches/{id}:cancel',
      tags: ['/batches'],
      summary: 'Cancel a batch',
      description: 'Cancels an in-progress batch',
      successDescription: 'A successful response.',
    })
    .input(type({ id: type('string') }))
    .output(CancelBatchResponseSchema),
  getV1EmbedJobs: oc
    .route({
      method: 'GET',
      path: '/v1/embed-jobs',
      tags: ['/embed-jobs'],
      summary: 'List Embed Jobs',
      description:
        'The list embed job endpoint allows users to view all embed jobs history for that specific user.',
    })
    .output(ListEmbedJobResponseSchema),
  postV1EmbedJobs: oc
    .route({
      method: 'POST',
      path: '/v1/embed-jobs',
      tags: ['/embed-jobs'],
      summary: 'Create an Embed Job',
      description:
        'This API launches an async Embed job for a [Dataset](https://docs.cohere.com/docs/datasets) of type `embed-input`. The result of a completed embed job is new Dataset of type `embed-output`, which contains the original text entries and the corresponding embeddings.',
    })
    .input(CreateEmbedJobRequestSchema)
    .output(CreateEmbedJobResponseSchema),
  getV1EmbedJobsId: oc
    .route({
      method: 'GET',
      path: '/v1/embed-jobs/{id}',
      tags: ['/embed-jobs'],
      summary: 'Fetch an Embed Job',
      description: 'This API retrieves the details about an embed job started by the same user.',
    })
    .input(type({ id: type('string') }))
    .output(EmbedJobSchema),
  postV1EmbedJobsIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/embed-jobs/{id}/cancel',
      tags: ['/embed-jobs'],
      summary: 'Cancel an Embed Job',
      description:
        "This API allows users to cancel an active embed job. Once invoked, the embedding process will be terminated, and users will be charged for the embeddings processed up to the cancellation point. It's important to note that partial results will not be available to users after cancellation.",
    })
    .input(type({ id: type('string') })),
  postV1Rerank: oc
    .route({
      method: 'POST',
      path: '/v1/rerank',
      summary: 'Rerank API (v1)',
      description:
        'This endpoint takes in a query and a list of texts and produces an ordered array with each text assigned a relevance score.',
    })
    .input(
      type({
        'model?': type('string').describe(
          'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
        ),
        query: type('string').describe('The search query'),
        documents: type(type('string').or(RerankDocumentSchema))
          .array()
          .describe(
            'A list of document objects or strings to rerank.\nIf a document is provided the text fields is required and all other fields will be preserved in the response.\n\nThe total max chunks (length of documents * max_chunks_per_doc) must be less than 10000.\n\nWe recommend a maximum of 1,000 documents for optimal endpoint performance.',
          ),
        'top_n?': type('number.integer >= 1').describe(
          'The number of most relevant documents or indices to return, defaults to the length of the documents',
        ),
        'rank_fields?': type('string[]').describe(
          "If a JSON object is provided, you can specify which keys you would like to have considered for reranking. The model will rerank based on order of the fields passed in (i.e. rank_fields=['title','author','text'] will rerank using the values in title, author, text  sequentially. If the length of title, author, and text exceeds the context length of the model, the chunking will not re-consider earlier fields). If not provided, the model will use the default text field for ranking.",
        ),
        'return_documents?': type('boolean').describe(
          '- If false, returns results without the doc text - the api will return a list of {index, relevance score} where index is inferred from the list passed into the request.\n- If true, returns results with the doc text passed in - the api will return an ordered list of {index, text, relevance score} where index + text refers to the list passed into the request.',
        ),
        'max_chunks_per_doc?': type('number.integer').describe(
          'The maximum number of chunks to produce internally from a document',
        ),
      }),
    )
    .output(
      type({
        'id?': 'string',
        results: type(
          type({
            'document?': type({
              text: type('string').describe('The text of the document to rerank'),
            }).describe(
              'If `return_documents` is set as `false` this will return none, if `true` it will return the documents passed in',
            ),
            index: type('number.integer').describe(
              'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
            ),
            relevance_score: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
              ),
          }),
        )
          .array()
          .describe('An ordered list of ranked documents'),
        'meta?': ApiMetaSchema,
      }),
    ),
  postV2Rerank: oc
    .route({
      method: 'POST',
      path: '/v2/rerank',
      summary: 'Rerank API (v2)',
      description:
        'This endpoint takes in a query and a list of texts and produces an ordered array with each text assigned a relevance score.',
    })
    .input(
      type({
        model: type('string').describe(
          'The identifier of one of the available [Rerank models](https://docs.cohere.com/docs/rerank).',
        ),
        query: type('string').describe('The search query'),
        documents: type('string[]').describe(
          'A list of texts that will be compared to the `query`.\nFor optimal performance we recommend against sending more than 1,000 documents in a single request.\n\n**Note**: long documents will automatically be truncated to the value of `max_tokens_per_doc`.\n\n**Note**: structured data should be formatted as YAML strings for best performance.',
        ),
        'top_n?': type('number.integer >= 1').describe(
          'Limits the number of returned rerank results to the specified value. If not passed, all the rerank results will be returned.',
        ),
        'max_tokens_per_doc?': type('number.integer').describe(
          'Defaults to `4096`. Long documents will be automatically truncated to the specified number of tokens.',
        ),
        'relevant_spans?': RerankRelevantSpansSchema,
        'priority?': type('number.integer >= 0 & number.integer <= 999').describe(
          'Controls how early the request is handled. Lower numbers indicate higher priority (default: 0, the highest). When the system is under load, higher-priority requests are processed first and are the least likely to be dropped.',
        ),
      }),
    )
    .output(
      type({
        'id?': 'string',
        results: type(
          type({
            index: type('number.integer').describe(
              'Corresponds to the index in the original list of documents to which the ranked document belongs. (i.e. if the first value in the `results` object has an `index` value of 3, it means in the list of documents passed in, the document at `index=3` had the highest relevance)',
            ),
            relevance_score: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'Relevance scores are normalized to be in the range `[0, 1]`. Scores close to `1` indicate a high relevance to the query, and scores closer to `0` indicate low relevance. It is not accurate to assume a score of 0.9 means the document is 2x more relevant than a document with a score of 0.45',
              ),
            'relevant_spans?': type(RerankRelevantSpanResponseSchema)
              .array()
              .describe(
                'The spans of this document that are most relevant to the query, ordered from most to least relevant. Only returned when the request enabled `relevant_spans` and the model found at least one span for the document.',
              ),
          }),
        )
          .array()
          .describe('An ordered list of ranked documents'),
        'meta?': ApiMetaSchema,
      }),
    ),
  postV1Classify: oc
    .route({
      method: 'POST',
      path: '/v1/classify',
      summary: 'Classify',
      description:
        "This endpoint makes a prediction about which label fits the specified text inputs best. To make a prediction, Classify uses the provided `examples` of text + label pairs as a reference.\nNote: [Fine-tuned models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don't require the `examples` parameter to be passed in explicitly.",
      deprecated: true,
    })
    .input(
      type({
        inputs: type('string[]')
          .and(type('unknown[] <= 96'))
          .describe(
            'A list of up to 96 texts to be classified. Each one must be a non-empty string.\nThere is, however, no consistent, universal limit to the length a particular input can be. We perform classification on the first `x` tokens of each input, and `x` varies depending on which underlying model is powering classification. The maximum token length for each model is listed in the "max tokens" column [here](https://docs.cohere.com/docs/models).\nNote: by default the `truncate` parameter is set to `END`, so tokens exceeding the limit will be automatically dropped. This behavior can be disabled by setting `truncate` to `NONE`, which will result in validation errors for longer texts.',
          ),
        'examples?': type(type(ClassifyExampleSchema).array())
          .and(type('unknown[] <= 2500'))
          .describe(
            'An array of examples to provide context to the model. Each example is a text string and its associated label/class. Each unique label requires at least 2 examples associated with it; the maximum number of examples is 2500, and each example has a maximum length of 512 tokens. The values should be structured as `{text: "...",label: "..."}`.\nNote: [Fine-tuned Models](https://docs.cohere.com/docs/classify-fine-tuning) trained on classification examples don\'t require the `examples` parameter to be passed in explicitly.',
          ),
        'model?': type('string').describe(
          'ID of a [Fine-tuned](https://docs.cohere.com/v2/docs/classify-starting-the-training) Classify model',
        ),
        'preset?': type('string').describe(
          "The ID of a custom playground preset. You can create presets in the [playground](https://dashboard.cohere.com/playground). If you use a preset, all other parameters become optional, and any included parameters will override the preset's parameters.",
        ),
        'truncate?': type("'NONE' | 'START' | 'END'").describe(
          'One of `NONE|START|END` to specify how the API will handle inputs longer than the maximum token length.\nPassing `START` will discard the start of the input. `END` will discard the end of the input. In both cases, input is discarded until the remaining input is exactly the maximum input token length for the model.\nIf `NONE` is selected, when the input exceeds the maximum input token length an error will be returned.',
        ),
      }),
    )
    .output(
      type({
        id: 'string',
        classifications: type(
          type({
            id: 'string',
            'input?': type('string').describe('The input text that was classified'),
            'prediction?': type('string').describe(
              'The predicted label for the associated query (only filled for single-label models)',
            ),
            predictions: type('string[]').describe(
              'An array containing the predicted labels for the associated query (only filled for single-label classification)',
            ),
            'confidence?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(
                'The confidence score for the top predicted class (only filled for single-label classification)',
              ),
            confidences: type(
              type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            )
              .array()
              .describe(
                'An array containing the confidence scores of all the predictions in the same order',
              ),
            labels: type({
              '[string]': type({
                'confidence?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
            }).describe(
              "A map containing each label and its confidence score according to the classifier. All the confidence scores add up to 1 for single-label classification. For multi-label classification the label confidences are independent of each other, so they don't have to sum up to 1.",
            ),
            classification_type: type("'single-label' | 'multi-label'").describe(
              'The type of classification performed',
            ),
          }),
        ).array(),
        'meta?': ApiMetaSchema,
      }),
    ),
  getV1Datasets: oc
    .route({
      method: 'GET',
      path: '/v1/datasets',
      tags: ['/datasets'],
      summary: 'List Datasets',
      description: 'List datasets that have been created.',
      successDescription: 'A successful response.',
    })
    .input(
      type({
        'datasetType?': type('string'),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'validationStatus?': DatasetValidationStatusSchema,
      }),
    )
    .output(type({ 'datasets?': type(DatasetSchema).array() })),
  postV1Datasets: oc
    .route({
      method: 'POST',
      path: '/v1/datasets',
      tags: ['/datasets'],
      summary: 'Create a Dataset',
      description:
        "Create a dataset by uploading a file. See ['Dataset Creation'](https://docs.cohere.com/docs/datasets#dataset-creation) for more information.",
      successDescription: 'A successful response.',
    })
    .input(
      type({
        name: type('string'),
        type: DatasetTypeSchema,
        'keep_original_file?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'skip_malformed_input?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'keep_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'optional_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'text_separator?': type('string'),
        'csv_delimiter?': type('string'),
      }),
    )
    .output(type({ 'id?': type('string').describe('The dataset ID') })),
  getV1DatasetsUsage: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/usage',
      tags: ['/datasets'],
      summary: 'Get Dataset Usage',
      description:
        'View the dataset storage usage for your Organization. Each Organization can have up to 10GB of storage across all their users.',
      successDescription: 'A successful response.',
    })
    .output(
      type({
        'organization_usage?': type('number').describe(
          'The total number of bytes used by the organization.',
        ),
      }),
    ),
  getV1DatasetsId: oc
    .route({
      method: 'GET',
      path: '/v1/datasets/{id}',
      tags: ['/datasets'],
      summary: 'Get a Dataset',
      description:
        "Retrieve a dataset by ID. See ['Datasets'](https://docs.cohere.com/docs/datasets) for more information.",
      successDescription: 'A successful response.',
    })
    .input(type({ id: type('string').and(/^(?!usage$).*$/) }))
    .output(type({ dataset: DatasetSchema })),
  deleteV1DatasetsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/datasets/{id}',
      tags: ['/datasets'],
      summary: 'Delete a Dataset',
      description:
        'Delete a dataset by ID. Datasets are automatically deleted after 30 days, but they can also be deleted manually.',
      successDescription: 'A successful response.',
    })
    .input(type({ id: type('string').and(/^(?!usage$).*$/) }))
    .output(type({})),
  postV1Summarize: oc
    .route({
      method: 'POST',
      path: '/v1/summarize',
      summary: 'Summarize',
      description:
        '<Warning>\nThis API is marked as "Legacy" and is no longer maintained. Follow the [migration guide](https://docs.cohere.com/docs/migrating-from-cogenerate-to-cochat) to start using the Chat API.\n</Warning>\nGenerates a summary in English for a given text.\n',
      deprecated: true,
    })
    .input(
      type({
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 250 || ctx.mustBe('at least 250 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'),
          )
          .describe(
            'The text to generate a summary for. Can be up to 100,000 characters long. Currently the only supported language is English.',
          ),
        'length?': type("'short' | 'medium' | 'long'").describe(
          'One of `short`, `medium`, `long`, or `auto` defaults to `auto`. Indicates the approximate length of the summary. If `auto` is selected, the best option will be picked based on the input text.',
        ),
        'format?': type("'paragraph' | 'bullets'").describe(
          'One of `paragraph`, `bullets`, or `auto`, defaults to `auto`. Indicates the style in which the summary will be delivered - in a free form paragraph or in bullet points. If `auto` is selected, the best option will be picked based on the input text.',
        ),
        'model?': type('string').describe(
          'The identifier of the model to generate the summary with. See the available [Cohere models](https://docs.cohere.com/docs/models). Smaller, "light" models are faster, while larger models will perform better.',
        ),
        'extractiveness?': type("'low' | 'medium' | 'high'").describe(
          'One of `low`, `medium`, `high`, or `auto`, defaults to `auto`. Controls how close to the original text the summary is. `high` extractiveness summaries will lean towards reusing sentences verbatim, while `low` extractiveness summaries will tend to paraphrase more. If `auto` is selected, the best option will be picked based on the input text.',
        ),
        'temperature?': type('number >= 0 & number <= 5').describe(
          'Ranges from 0 to 5. Controls the randomness of the output. Lower values tend to generate more “predictable” output, while higher values tend to generate more “creative” output. The sweet spot is typically between 0 and 1.',
        ),
        'additional_command?': type('string').describe(
          'A free-form instruction for modifying how the summaries get generated. Should complete the sentence "Generate a summary _". Eg. "focusing on the next steps" or "written by Yoda"',
        ),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('Generated ID for the summary'),
        'summary?': type('string').describe('Generated summary for the text'),
        'meta?': ApiMetaSchema,
      }),
    ),
  postV1Tokenize: oc
    .route({
      method: 'POST',
      path: '/v1/tokenize',
      summary: 'Tokenize',
      description:
        'This endpoint splits input text into smaller units called tokens using byte-pair encoding (BPE). To learn more about tokenization and byte pair encoding, see the tokens page.',
    })
    .input(
      type({
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe(
            'The string to be tokenized, the minimum text length is 1 character, and the maximum text length is 65536 characters.',
          ),
        model: type('string').describe(
          'The input will be tokenized by the tokenizer that is used by this model.',
        ),
      }),
    )
    .output(
      type({
        tokens: type('number.integer[]').describe(
          'An array of tokens, where each token is an integer.',
        ),
        token_strings: 'string[]',
        'meta?': ApiMetaSchema,
      }),
    ),
  postV1Detokenize: oc
    .route({
      method: 'POST',
      path: '/v1/detokenize',
      summary: 'Detokenize',
      description:
        'This endpoint takes tokens using byte-pair encoding and returns their text representation. To learn more about tokenization and byte pair encoding, see the tokens page.',
    })
    .input(
      type({
        tokens: type('number.integer[]')
          .and(type('1 <= unknown[] <= 65536'))
          .describe('The list of tokens to be detokenized.'),
        model: type('string').describe(
          'An optional parameter to provide the model name. This will ensure that the detokenization is done by the tokenizer used by that model.',
        ),
      }),
    )
    .output(
      type({
        text: type('string').describe('A string representing the list of tokens.'),
        'meta?': ApiMetaSchema,
      }),
    ),
  getV1Connectors: oc
    .route({
      method: 'GET',
      path: '/v1/connectors',
      tags: ['/connectors'],
      summary: 'List Connectors',
      description:
        "Returns a list of connectors ordered by descending creation date (newer first). See ['Managing your Connector'](https://docs.cohere.com/docs/managing-your-connector) for more information.",
      deprecated: true,
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ListConnectorsResponseSchema),
  postV1Connectors: oc
    .route({
      method: 'POST',
      path: '/v1/connectors',
      tags: ['/connectors'],
      summary: 'Create a Connector',
      description:
        "Creates a new connector. The connector is tested during registration and will cancel registration when the test is unsuccessful. See ['Creating and Deploying a Connector'](https://docs.cohere.com/v1/docs/creating-and-deploying-a-connector) for more information.",
      deprecated: true,
    })
    .input(CreateConnectorRequestSchema)
    .output(CreateConnectorResponseSchema),
  getV1ConnectorsId: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{id}',
      tags: ['/connectors'],
      summary: 'Get a Connector',
      description:
        "Retrieve a connector by ID. See ['Connectors'](https://docs.cohere.com/docs/connectors) for more information.",
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(GetConnectorResponseSchema),
  deleteV1ConnectorsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{id}',
      tags: ['/connectors'],
      summary: 'Delete a Connector',
      description:
        "Delete a connector by ID. See ['Connectors'](https://docs.cohere.com/docs/connectors) for more information.",
      deprecated: true,
    })
    .input(type({ id: type('string') }))
    .output(DeleteConnectorResponseSchema),
  patchV1ConnectorsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/connectors/{id}',
      tags: ['/connectors'],
      summary: 'Update a Connector',
      description:
        "Update a connector by ID. Omitted fields will not be updated. See ['Managing your Connector'](https://docs.cohere.com/docs/managing-your-connector) for more information.",
      deprecated: true,
    })
    .input(
      type({
        id: type('string'),
        'name?': type('string').describe('A human-readable name for the connector.'),
        'url?': type('string').describe(
          'The URL of the connector that will be used to search for documents.',
        ),
        'excludes?': type('string[]').describe(
          'A list of fields to exclude from the prompt (fields remain in the document).',
        ),
        'oauth?': CreateConnectorOAuthSchema,
        'active?': type('boolean'),
        'continue_on_failure?': type('boolean'),
        'service_auth?': CreateConnectorServiceAuthSchema,
      }),
    )
    .output(UpdateConnectorResponseSchema),
  postV1ConnectorsIdOauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/v1/connectors/{id}/oauth/authorize',
      tags: ['/connectors'],
      summary: 'Authorize with oAuth',
      description:
        "Authorize the connector with the given ID for the connector oauth app.  See ['Connector Authentication'](https://docs.cohere.com/docs/connector-authentication) for more information.",
      deprecated: true,
    })
    .input(type({ id: type('string'), 'after_token_redirect?': type('string') }))
    .output(OAuthAuthorizeResponseSchema),
  getV1ModelsModel: oc
    .route({
      method: 'GET',
      path: '/v1/models/{model}',
      tags: ['/models'],
      summary: 'Get a Model',
      description: 'Returns the details of a model, provided its name.',
    })
    .input(type({ model: type('string') }))
    .output(GetModelResponseSchema),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['/models'],
      summary: 'List Models',
      description: 'Returns a list of models available for use.',
    })
    .input(
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page_token?': type('string'),
        'endpoint?': CompatibleEndpointSchema,
        'default_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ListModelsResponseSchema),
  postV1CheckApiKey: oc
    .route({
      method: 'POST',
      path: '/v1/check-api-key',
      summary: 'Check API key',
      description: 'Checks that the api key in the Authorization header is valid and active\n',
    })
    .output(type({ valid: 'boolean', 'organization_id?': 'string', 'owner_id?': 'string' })),
  getV1FinetuningFinetunedModels: oc
    .route({
      method: 'GET',
      path: '/v1/finetuning/finetuned-models',
      tags: ['/finetuning'],
      summary: 'Lists fine-tuned models.',
      description: 'Returns a list of fine-tuned models that the user has access to.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': type('string'),
        'order_by?': type('string'),
      }),
    )
    .output(ListFinetunedModelsResponseSchema),
  postV1FinetuningFinetunedModels: oc
    .route({
      method: 'POST',
      path: '/v1/finetuning/finetuned-models',
      tags: ['/finetuning'],
      summary: 'Trains and deploys a fine-tuned model.',
      description:
        'Creates a new fine-tuned model. The model will be trained on the dataset specified in the request body. The training process may take some time, and the model will be available once the training is complete.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(FinetunedModelSchema)
    .output(CreateFinetunedModelResponseSchema),
  getV1FinetuningFinetunedModelsId: oc
    .route({
      method: 'GET',
      path: '/v1/finetuning/finetuned-models/{id}',
      tags: ['/finetuning'],
      summary: 'Returns a fine-tuned model by ID.',
      description: 'Retrieve a fine-tuned model by its ID.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(type({ id: type('string') }))
    .output(GetFinetunedModelResponseSchema),
  deleteV1FinetuningFinetunedModelsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/finetuning/finetuned-models/{id}',
      tags: ['/finetuning'],
      summary: 'Deletes a fine-tuned model.',
      description:
        'Deletes a fine-tuned model. The model will be removed from the system and will no longer be available for use.\nThis operation is irreversible.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(type({ id: type('string') }))
    .output(DeleteFinetunedModelResponseSchema),
  patchV1FinetuningFinetunedModelsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/finetuning/finetuned-models/{id}',
      tags: ['/finetuning'],
      summary: 'Updates a fine-tuned model.',
      description:
        'Updates the fine-tuned model with the given ID. The model will be updated with the new settings and name provided in the request body.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(
      type({
        id: type('string'),
        name: type('string').describe('FinetunedModel name (e.g. `foobar`).'),
        'creator_id?': type('string').describe('User ID of the creator.'),
        'organization_id?': type('string').describe('Organization ID.'),
        settings: SettingsSchema,
        'status?': StatusSchema,
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Creation timestamp.'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Latest update timestamp.'),
        'completed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp for the completed fine-tuning.'),
        'last_used?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Deprecated: Timestamp for the latest request to this fine-tuned model.'),
      }),
    )
    .output(UpdateFinetunedModelResponseSchema),
  getV1FinetuningFinetunedModelsFinetunedModelIdEvents: oc
    .route({
      method: 'GET',
      path: '/v1/finetuning/finetuned-models/{finetuned_model_id}/events',
      tags: ['/finetuning'],
      summary: 'Fetch history of statuses for a fine-tuned model.',
      description:
        'Returns a list of events that occurred during the life-cycle of the fine-tuned model.\nThe events are ordered by creation time, with the most recent event first.\nThe list can be paginated using `page_size` and `page_token` parameters.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(
      type({
        finetuned_model_id: type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': type('string'),
        'order_by?': type('string'),
      }),
    )
    .output(ListEventsResponseSchema),
  getV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics: oc
    .route({
      method: 'GET',
      path: '/v1/finetuning/finetuned-models/{finetuned_model_id}/training-step-metrics',
      tags: ['/finetuning'],
      summary: 'Retrieve training metrics for fine-tuned models.',
      description:
        'Returns a list of metrics measured during the training of a fine-tuned model.\nThe metrics are ordered by step number, with the most recent step first.\nThe list can be paginated using `page_size` and `page_token` parameters.',
      deprecated: true,
      successDescription: 'A successful response.',
    })
    .input(
      type({
        finetuned_model_id: type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': type('string'),
      }),
    )
    .output(ListTrainingStepMetricsResponseSchema),
}
