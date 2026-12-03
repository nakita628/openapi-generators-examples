import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      text: type('string'),
      'kind?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app?': type('string'),
    }),
  )
  .output(
    type(
      type({
        ask_id: 'number',
        id: 'number',
        version_id: 'number',
        summary: 'string',
        'description?': 'string',
        app: 'string',
        kind: HubScriptKindSchema,
        score: 'number',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
