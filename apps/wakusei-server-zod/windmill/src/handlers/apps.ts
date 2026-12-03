import { os } from '@orpc/server'
import * as z from 'zod'

export const getAppsHubList = os
  .route({
    method: 'GET',
    path: '/apps/hub/list',
    tags: ['app'],
    summary: 'list all hub apps',
    successDescription: 'hub apps list',
  })
  .output(
    z.object({
      apps: z
        .array(
          z.object({
            id: z.number(),
            app_id: z.number(),
            summary: z.string(),
            apps: z.array(z.string()),
            approved: z.boolean(),
            votes: z.number(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsHubGetId = os
  .route({
    method: 'GET',
    path: '/apps/hub/get/{id}',
    tags: ['app'],
    summary: 'get hub app by id',
    successDescription: 'app',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ app: z.object({ summary: z.string(), value: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsHubGetRawId = os
  .route({
    method: 'GET',
    path: '/apps/hub/get_raw/{id}',
    tags: ['app'],
    summary: 'get hub raw app by id',
    successDescription: 'raw app',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ app: z.object({ summary: z.string(), value: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
