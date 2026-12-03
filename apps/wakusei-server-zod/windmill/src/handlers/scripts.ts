import { os } from '@orpc/server'
import * as z from 'zod'
import { HubScriptKindSchema } from '../components'

export const getScriptsHubGetPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/get/{path}',
    tags: ['script'],
    summary: 'get hub script content by path',
    successDescription: 'script details',
  })
  .input(z.object({ path: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsHubGetFullPath = os
  .route({
    method: 'GET',
    path: '/scripts/hub/get_full/{path}',
    tags: ['script'],
    summary: 'get full hub script by path',
    successDescription: 'script details',
  })
  .input(z.object({ path: z.string() }))
  .output(
    z.object({
      content: z.string(),
      lockfile: z.string().exactOptional(),
      schema: z.any().exactOptional(),
      language: z.string(),
      summary: z.string().exactOptional(),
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
  .input(z.object({ path: z.string() }))
  .output(z.object({ success: z.boolean() }))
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
    z.object({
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
      kind: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      asks: z
        .array(
          z.object({
            id: z.number(),
            ask_id: z.number(),
            summary: z.string(),
            description: z.string().nullable().exactOptional(),
            app: z.string(),
            version_id: z.number(),
            kind: HubScriptKindSchema,
            votes: z.number(),
            views: z.number(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
