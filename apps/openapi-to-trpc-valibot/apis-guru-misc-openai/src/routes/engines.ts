import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateSearchResponseSchema, EngineSchema, ListEnginesResponseSchema } from '../components'

const t = initTRPC.create()

export const enginesRouter = t.router({
  getEngines: t.procedure.output(ListEnginesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnginesEngineId: t.procedure
    .input(v.object({ engine_id: v.pipe(v.string(), v.metadata({ examples: ['davinci'] })) }))
    .output(EngineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnginesEngineIdSearch: t.procedure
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
        max_rerank: v.pipe(
          v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))), 200),
          v.description(
            'The maximum number of documents to be re-ranked and returned by search.\n\nThis flag only takes effect when `file` is set.\n',
          ),
        ),
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Query to search against the documents.'),
          v.metadata({ examples: ['the president'] }),
        ),
        return_metadata: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'A special boolean flag for showing metadata. If set to `true`, each document entry in the returned JSON will contain a "metadata" field.\n\nThis flag only takes effect when `file` is set.\n',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
