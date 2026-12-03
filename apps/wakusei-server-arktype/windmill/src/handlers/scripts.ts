import { os } from '@orpc/server'
import { type } from 'arktype'
import { HubScriptKindSchema } from '../components'

export const getScriptsHubGetPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/get/{path}',
    tags: ['script'],
    summary: 'get hub script content by path',
    successDescription: 'script details',
  })
  .input(type({ path: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsHubGetFullPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/get_full/{path}',
    tags: ['script'],
    summary: 'get full hub script by path',
    successDescription: 'script details',
  })
  .input(type({ path: type('string') }))
  .output(
    type({
      content: 'string',
      'lockfile?': 'string',
      'schema?': 'unknown',
      language: 'string',
      'summary?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsHubPickPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/pick/{path}',
    tags: ['script'],
    summary: 'record hub script pick',
    successDescription: 'script pick recorded',
  })
  .input(type({ path: type('string') }))
  .output(type({ success: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsHubTop = os
  .route({
    method: 'GET',
    path: '/scripts/hub/top',
    tags: ['script'],
    summary: 'get top hub scripts',
    successDescription: 'hub scripts list',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'app?': type('string'),
      'kind?': type('string'),
    }),
  )
  .output(
    type({
      'asks?': type(
        type({
          id: 'number',
          ask_id: 'number',
          summary: 'string',
          'description?': 'string | null',
          app: 'string',
          version_id: 'number',
          kind: HubScriptKindSchema,
          votes: 'number',
          views: 'number',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
