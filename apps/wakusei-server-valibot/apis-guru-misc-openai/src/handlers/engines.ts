import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateSearchResponseSchema, EngineSchema, ListEnginesResponseSchema } from '../components'

export const getEngines = os
  .route({
    method: 'GET',
    path: '/engines',
    tags: ['OpenAI'],
    summary:
      'Lists the currently available (non-finetuned) models, and provides basic information about each one such as the owner and availability.',
    deprecated: true,
  })
  .output(ListEnginesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnginesEngineId = os
  .route({
    method: 'GET',
    path: '/engines/{engine_id}',
    tags: ['OpenAI'],
    summary:
      'Retrieves a model instance, providing basic information about it such as the owner and availability.',
    deprecated: true,
  })
  .input(v.object({ engine_id: v.pipe(v.string(), v.metadata({ examples: ['davinci'] })) }))
  .output(EngineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnginesEngineIdSearch = os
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
  .output(CreateSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
