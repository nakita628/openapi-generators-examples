import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      text: z.string(),
      kind: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      app: z.string().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        ask_id: z.number(),
        id: z.number(),
        version_id: z.number(),
        summary: z.string(),
        description: z.string().exactOptional(),
        app: z.string(),
        kind: HubScriptKindSchema,
        score: z.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
