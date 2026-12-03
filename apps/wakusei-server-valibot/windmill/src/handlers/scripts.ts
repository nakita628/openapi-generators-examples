import { os } from '@orpc/server'
import * as v from 'valibot'
import { HubScriptKindSchema } from '../components'

export const getScriptsHubGetPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/get/{path}',
    tags: ['script'],
    summary: 'get hub script content by path',
    successDescription: 'script details',
  })
  .input(v.object({ path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsHubGetFullPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/get_full/{path}',
    tags: ['script'],
    summary: 'get full hub script by path',
    successDescription: 'script details',
  })
  .input(v.object({ path: v.string() }))
  .output(
    v.object({
      content: v.string(),
      lockfile: v.optional(v.string()),
      schema: v.optional(v.any()),
      language: v.string(),
      summary: v.optional(v.string()),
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
  .input(v.object({ path: v.string() }))
  .output(v.object({ success: v.boolean() }))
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
    v.object({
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
      kind: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        asks: v.array(
          v.object({
            id: v.number(),
            ask_id: v.number(),
            summary: v.string(),
            description: v.optional(v.nullable(v.string())),
            app: v.string(),
            version_id: v.number(),
            kind: HubScriptKindSchema,
            votes: v.number(),
            views: v.number(),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
