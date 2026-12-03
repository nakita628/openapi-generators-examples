import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'filter[profile]': z.string().exactOptional(),
      'filter[type]': z.string().exactOptional(),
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
  .input(z.object({ scriptId: z.string() }))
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
    z.object({
      scriptId: z.string(),
      guid: z.string().exactOptional(),
      profile: z.string().exactOptional(),
      hep_alias: z.string().exactOptional(),
      type: z.string().exactOptional(),
      hepid: z.int().exactOptional(),
      status: z.boolean().exactOptional(),
      script: z.string().exactOptional(),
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
  .input(z.object({ scriptId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
