import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAppsHubList = os
  .route({
    method: 'GET',
    path: '/apps/hub/list',
    tags: ['app'],
    summary: 'list all hub apps',
    successDescription: 'hub apps list',
  })
  .output(
    v.partial(
      v.object({
        apps: v.array(
          v.object({
            id: v.number(),
            app_id: v.number(),
            summary: v.string(),
            apps: v.array(v.string()),
            approved: v.boolean(),
            votes: v.number(),
          }),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({ app: v.object({ summary: v.string(), value: v.any() }) }))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({ app: v.object({ summary: v.string(), value: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
