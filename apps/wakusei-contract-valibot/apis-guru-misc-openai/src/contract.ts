import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateAnswerRequestSchema,
  CreateAnswerResponseSchema,
  CreateChatCompletionRequestSchema,
  CreateChatCompletionResponseSchema,
  CreateClassificationRequestSchema,
  CreateClassificationResponseSchema,
  CreateCompletionRequestSchema,
  CreateCompletionResponseSchema,
  CreateEditRequestSchema,
  CreateEditResponseSchema,
  CreateEmbeddingRequestSchema,
  CreateEmbeddingResponseSchema,
  CreateFineTuneRequestSchema,
  CreateImageRequestSchema,
  CreateModerationRequestSchema,
  CreateModerationResponseSchema,
  CreateSearchResponseSchema,
  CreateTranscriptionResponseSchema,
  CreateTranslationResponseSchema,
  DeleteFileResponseSchema,
  DeleteModelResponseSchema,
  EngineSchema,
  FineTuneSchema,
  ImagesResponseSchema,
  ListEnginesResponseSchema,
  ListFilesResponseSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
  ListModelsResponseSchema,
  ModelSchema,
  OpenAIFileSchema,
} from './components'

export const contract = {
  postAnswers: oc
    .route({
      method: 'POST',
      path: '/answers',
      tags: ['OpenAI'],
      summary:
        'Answers the specified question using the provided documents and examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over provided documents or files to find relevant context. The relevant context is combined with the provided examples and question to create the prompt for [completion](/docs/api-reference/completions).\n',
      deprecated: true,
    })
    .input(CreateAnswerRequestSchema)
    .output(CreateAnswerResponseSchema),
  postAudioTranscriptions: oc
    .route({
      method: 'POST',
      path: '/audio/transcriptions',
      tags: ['OpenAI'],
      summary: 'Transcribes audio into the input language.',
    })
    .output(CreateTranscriptionResponseSchema),
  postAudioTranslations: oc
    .route({
      method: 'POST',
      path: '/audio/translations',
      tags: ['OpenAI'],
      summary: 'Translates audio into into English.',
    })
    .output(CreateTranslationResponseSchema),
  postChatCompletions: oc
    .route({
      method: 'POST',
      path: '/chat/completions',
      tags: ['OpenAI'],
      summary: 'Creates a completion for the chat message',
    })
    .input(CreateChatCompletionRequestSchema)
    .output(CreateChatCompletionResponseSchema),
  postClassifications: oc
    .route({
      method: 'POST',
      path: '/classifications',
      tags: ['OpenAI'],
      summary:
        'Classifies the specified `query` using provided examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over the labeled examples\nto select the ones most relevant for the particular query. Then, the relevant examples\nare combined with the query to construct a prompt to produce the final label via the\n[completions](/docs/api-reference/completions) endpoint.\n\nLabeled examples can be provided via an uploaded `file`, or explicitly listed in the\nrequest using the `examples` parameter for quick tests and small scale use cases.\n',
      deprecated: true,
    })
    .input(CreateClassificationRequestSchema)
    .output(CreateClassificationResponseSchema),
  postCompletions: oc
    .route({
      method: 'POST',
      path: '/completions',
      tags: ['OpenAI'],
      summary: 'Creates a completion for the provided prompt and parameters',
    })
    .input(CreateCompletionRequestSchema)
    .output(CreateCompletionResponseSchema),
  postEdits: oc
    .route({
      method: 'POST',
      path: '/edits',
      tags: ['OpenAI'],
      summary: 'Creates a new edit for the provided input, instruction, and parameters.',
    })
    .input(CreateEditRequestSchema)
    .output(CreateEditResponseSchema),
  postEmbeddings: oc
    .route({
      method: 'POST',
      path: '/embeddings',
      tags: ['OpenAI'],
      summary: 'Creates an embedding vector representing the input text.',
    })
    .input(CreateEmbeddingRequestSchema)
    .output(CreateEmbeddingResponseSchema),
  getEngines: oc
    .route({
      method: 'GET',
      path: '/engines',
      tags: ['OpenAI'],
      summary:
        'Lists the currently available (non-finetuned) models, and provides basic information about each one such as the owner and availability.',
      deprecated: true,
    })
    .output(ListEnginesResponseSchema),
  getEnginesEngineId: oc
    .route({
      method: 'GET',
      path: '/engines/{engine_id}',
      tags: ['OpenAI'],
      summary:
        'Retrieves a model instance, providing basic information about it such as the owner and availability.',
      deprecated: true,
    })
    .input(v.object({ engine_id: v.pipe(v.string(), v.metadata({ examples: ['davinci'] })) }))
    .output(EngineSchema),
  postEnginesEngineIdSearch: oc
    .route({
      method: 'POST',
      path: '/engines/{engine_id}/search',
      tags: ['OpenAI'],
      summary:
        'The search endpoint computes similarity scores between provided query and documents. Documents can be passed directly to the API if there are no more than 200 of them.\n\nTo go beyond the 200 document limit, documents can be processed offline and then used for efficient retrieval at query time. When `file` is set, the search endpoint searches over all the documents in the given file and returns up to the `max_rerank` number of documents. These documents will be returned along with their search scores.\n\nThe similarity score is a positive score that usually ranges from 0 to 300 (but can sometimes go higher), where a score above 200 usually means the document is semantically similar to the query.\n',
      deprecated: true,
    })
    .input(
      v.object({
        engine_id: v.pipe(v.string(), v.metadata({ examples: ['davinci'] })),
        documents: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(200))),
            v.description(
              'Up to 200 documents to search over, provided as a list of strings.\n\nThe maximum document length (in tokens) is 2034 minus the number of tokens in the query.\n\nYou should specify either `documents` or a `file`, but not both.\n',
            ),
            v.metadata({ examples: ["['White House', 'hospital', 'school']"] }),
          ),
        ),
        file: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of an uploaded file that contains documents to search over.\n\nYou should specify either `documents` or a `file`, but not both.\n',
            ),
          ),
        ),
        max_rerank: v.optional(
          v.pipe(
            v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))), 200),
            v.description(
              'The maximum number of documents to be re-ranked and returned by search.\n\nThis flag only takes effect when `file` is set.\n',
            ),
          ),
        ),
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Query to search against the documents.'),
          v.metadata({ examples: ['the president'] }),
        ),
        return_metadata: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), false),
            v.description(
              'A special boolean flag for showing metadata. If set to `true`, each document entry in the returned JSON will contain a "metadata" field.\n\nThis flag only takes effect when `file` is set.\n',
            ),
          ),
        ),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
            ),
            v.metadata({ examples: ['user-1234'] }),
          ),
        ),
      }),
    )
    .output(CreateSearchResponseSchema),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['OpenAI'],
      summary: "Returns a list of files that belong to the user's organization.",
    })
    .output(ListFilesResponseSchema),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['OpenAI'],
      summary:
        'Upload a file that contains document(s) to be used across various endpoints/features. Currently, the size of all the files uploaded by one organization can be up to 1 GB. Please contact us if you need to increase the storage limit.\n',
    })
    .output(OpenAIFileSchema),
  getFilesFileId: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}',
      tags: ['OpenAI'],
      summary: 'Returns information about a specific file.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(OpenAIFileSchema),
  deleteFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/files/{file_id}',
      tags: ['OpenAI'],
      summary: 'Delete a file.',
    })
    .input(v.object({ file_id: v.string() }))
    .output(DeleteFileResponseSchema),
  getFilesFileIdContent: oc
    .route({
      method: 'GET',
      path: '/files/{file_id}/content',
      tags: ['OpenAI'],
      summary: 'Returns the contents of the specified file',
    })
    .input(v.object({ file_id: v.string() }))
    .output(v.string()),
  getFineTunes: oc
    .route({
      method: 'GET',
      path: '/fine-tunes',
      tags: ['OpenAI'],
      summary: "List your organization's fine-tuning jobs\n",
    })
    .output(ListFineTunesResponseSchema),
  postFineTunes: oc
    .route({
      method: 'POST',
      path: '/fine-tunes',
      tags: ['OpenAI'],
      summary:
        'Creates a job that fine-tunes a specified model from a given dataset.\n\nResponse includes details of the enqueued job including job status and the name of the fine-tuned models once complete.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
    })
    .input(CreateFineTuneRequestSchema)
    .output(FineTuneSchema),
  getFineTunesFineTuneId: oc
    .route({
      method: 'GET',
      path: '/fine-tunes/{fine_tune_id}',
      tags: ['OpenAI'],
      summary:
        'Gets info about the fine-tune job.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
    })
    .input(
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    )
    .output(FineTuneSchema),
  postFineTunesFineTuneIdCancel: oc
    .route({
      method: 'POST',
      path: '/fine-tunes/{fine_tune_id}/cancel',
      tags: ['OpenAI'],
      summary: 'Immediately cancel a fine-tune job.\n',
    })
    .input(
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    )
    .output(FineTuneSchema),
  getFineTunesFineTuneIdEvents: oc
    .route({
      method: 'GET',
      path: '/fine-tunes/{fine_tune_id}/events',
      tags: ['OpenAI'],
      summary: 'Get fine-grained status updates for a fine-tune job.\n',
    })
    .input(
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
        stream: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(ListFineTuneEventsResponseSchema),
  postImagesEdits: oc
    .route({
      method: 'POST',
      path: '/images/edits',
      tags: ['OpenAI'],
      summary: 'Creates an edited or extended image given an original image and a prompt.',
    })
    .output(ImagesResponseSchema),
  postImagesGenerations: oc
    .route({
      method: 'POST',
      path: '/images/generations',
      tags: ['OpenAI'],
      summary: 'Creates an image given a prompt.',
    })
    .input(CreateImageRequestSchema)
    .output(ImagesResponseSchema),
  postImagesVariations: oc
    .route({
      method: 'POST',
      path: '/images/variations',
      tags: ['OpenAI'],
      summary: 'Creates a variation of a given image.',
    })
    .output(ImagesResponseSchema),
  getModels: oc
    .route({
      method: 'GET',
      path: '/models',
      tags: ['OpenAI'],
      summary:
        'Lists the currently available models, and provides basic information about each one such as the owner and availability.',
    })
    .output(ListModelsResponseSchema),
  getModelsModel: oc
    .route({
      method: 'GET',
      path: '/models/{model}',
      tags: ['OpenAI'],
      summary:
        'Retrieves a model instance, providing basic information about the model such as the owner and permissioning.',
    })
    .input(v.object({ model: v.pipe(v.string(), v.metadata({ examples: ['text-davinci-001'] })) }))
    .output(ModelSchema),
  deleteModelsModel: oc
    .route({
      method: 'DELETE',
      path: '/models/{model}',
      tags: ['OpenAI'],
      summary: 'Delete a fine-tuned model. You must have the Owner role in your organization.',
    })
    .input(
      v.object({
        model: v.pipe(
          v.string(),
          v.metadata({ examples: ['curie:ft-acmeco-2021-03-03-21-44-20'] }),
        ),
      }),
    )
    .output(DeleteModelResponseSchema),
  postModerations: oc
    .route({
      method: 'POST',
      path: '/moderations',
      tags: ['OpenAI'],
      summary: "Classifies if text violates OpenAI's Content Policy",
    })
    .input(CreateModerationRequestSchema)
    .output(CreateModerationResponseSchema),
}
