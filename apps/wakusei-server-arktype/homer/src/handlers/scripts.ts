import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'filter[profile]?': type('string'),
      'filter[type]?': type('string'),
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
  .input(type({ scriptId: type('string') }))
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
    type({
      scriptId: type('string'),
      'guid?': type('string'),
      'profile?': type('string'),
      'hep_alias?': type('string'),
      'type?': type('string'),
      'hepid?': type('number.integer'),
      'status?': type('boolean'),
      'script?': type('string'),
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
  .input(type({ scriptId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
