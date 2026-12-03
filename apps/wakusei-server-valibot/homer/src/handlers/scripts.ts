import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  HepScriptUpsertSchema,
  IdResponseSchema,
} from '../components'

export const getScripts = os
  .route({
    method: 'GET',
    path: '/scripts',
    tags: ['Settings'],
    summary: 'List HEP scripts',
    successDescription: 'List of HEP scripts',
  })
  .input(
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'filter[profile]': v.optional(v.string()),
      'filter[type]': v.optional(v.string()),
    }),
  )
  .output(HepScriptListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScripts = os
  .route({
    method: 'POST',
    path: '/scripts',
    tags: ['Settings'],
    summary: 'Create HEP script (admin)',
    successStatus: 201,
  })
  .input(HepScriptUpsertSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScriptsScriptId = os
  .route({
    method: 'GET',
    path: '/scripts/{scriptId}',
    tags: ['Settings'],
    summary: 'Get HEP script by ID',
    successDescription: 'HEP script',
  })
  .input(v.object({ scriptId: v.string() }))
  .output(HepScriptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScriptsScriptId = os
  .route({
    method: 'PUT',
    path: '/scripts/{scriptId}',
    tags: ['Settings'],
    summary: 'Update HEP script (admin)',
    successDescription: 'Updated',
  })
  .input(
    v.object({
      scriptId: v.string(),
      guid: v.optional(v.string()),
      profile: v.optional(v.string()),
      hep_alias: v.optional(v.string()),
      type: v.optional(v.string()),
      hepid: v.optional(v.pipe(v.number(), v.integer())),
      status: v.optional(v.boolean()),
      script: v.optional(v.string()),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScriptsScriptId = os
  .route({
    method: 'DELETE',
    path: '/scripts/{scriptId}',
    tags: ['Settings'],
    summary: 'Delete HEP script (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(v.object({ scriptId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
