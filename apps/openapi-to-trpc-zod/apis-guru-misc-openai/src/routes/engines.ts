import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateSearchResponseSchema, EngineSchema, ListEnginesResponseSchema } from '../components'

const t = initTRPC.create()

export const enginesRouter = t.router({
  getEngines: t.procedure.output(ListEnginesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnginesEngineId: t.procedure
    .input(z.object({ engine_id: z.string().meta({ examples: ['davinci'] }) }))
    .output(EngineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnginesEngineIdSearch: t.procedure
    .input(
      z.object({
        engine_id: z.string().meta({ examples: ['davinci'] }),
        documents: z
          .array(z.string())
          .min(1)
          .max(200)
          .nullable()
          .meta({
            description:
              'Up to 200 documents to search over, provided as a list of strings.\n\nThe maximum document length (in tokens) is 2034 minus the number of tokens in the query.\n\nYou should specify either `documents` or a `file`, but not both.\n',
            examples: ["['White House', 'hospital', 'school']"],
          })
          .exactOptional(),
        file: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of an uploaded file that contains documents to search over.\n\nYou should specify either `documents` or a `file`, but not both.\n',
          })
          .exactOptional(),
        max_rerank: z
          .int()
          .min(1)
          .nullable()
          .default(200)
          .meta({
            description:
              'The maximum number of documents to be re-ranked and returned by search.\n\nThis flag only takes effect when `file` is set.\n',
          })
          .exactOptional(),
        query: z
          .string()
          .min(1)
          .meta({
            description: 'Query to search against the documents.',
            examples: ['the president'],
          }),
        return_metadata: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'A special boolean flag for showing metadata. If set to `true`, each document entry in the returned JSON will contain a "metadata" field.\n\nThis flag only takes effect when `file` is set.\n',
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'A unique identifier representing your end-user, which can help OpenAI to monitor and detect abuse. [Learn more](/docs/guides/safety-best-practices/end-user-ids).\n',
            examples: ['user-1234'],
          })
          .exactOptional(),
      }),
    )
    .output(CreateSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
