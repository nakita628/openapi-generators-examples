import { os } from '@orpc/server'
import * as v from 'valibot'
import { HubScriptKindSchema } from '../components'

export const getEmbeddingsQueryHubScripts = os
  .route({
    method: 'GET',
    path: '/embeddings/query_hub_scripts',
    tags: ['script'],
    summary: 'query hub scripts by similarity',
    successDescription: 'script details',
  })
  .input(
    v.object({
      text: v.string(),
      kind: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      app: v.optional(v.string()),
    }),
  )
  .output(
    v.array(
      v.object({
        ask_id: v.number(),
        id: v.number(),
        version_id: v.number(),
        summary: v.string(),
        description: v.optional(v.string()),
        app: v.string(),
        kind: HubScriptKindSchema,
        score: v.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
