import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  HepsubListResponseSchema,
  HepsubResponseSchema,
  HepsubSchemaSchema,
  IdResponseSchema,
} from '../components'

export const getHepsubs = os
  .route({
    method: 'GET',
    path: '/hepsubs',
    tags: ['Hepsub'],
    summary: 'List HEP subscriptions',
    successDescription: 'HEP subscriptions',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'filter[profile]?': type('string'),
      'filter[hepid]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[hep_alias]?': type('string'),
    }),
  )
  .output(HepsubListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHepsubs = os
  .route({
    method: 'POST',
    path: '/hepsubs',
    tags: ['Hepsub'],
    summary: 'Create HEP subscription (admin)',
    successStatus: 201,
  })
  .input(HepsubSchemaSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHepsubsHepsubId = os
  .route({
    method: 'GET',
    path: '/hepsubs/{hepsubId}',
    tags: ['Hepsub'],
    summary: 'HEP subscription by ID',
    successDescription: 'HEP subscription',
  })
  .input(type({ hepsubId: type('string') }))
  .output(HepsubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putHepsubsHepsubId = os
  .route({
    method: 'PUT',
    path: '/hepsubs/{hepsubId}',
    tags: ['Hepsub'],
    summary: 'Update HEP subscription (admin)',
    successDescription: 'Updated',
  })
  .input(
    type({
      hepsubId: type('string'),
      'guid?': type('string'),
      'profile?': type('string'),
      'hepid?': type('number.integer'),
      'hep_alias?': type('string'),
      'version?': type('number.integer'),
      'mapping?': type({}),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHepsubsHepsubId = os
  .route({
    method: 'DELETE',
    path: '/hepsubs/{hepsubId}',
    tags: ['Hepsub'],
    summary: 'Delete HEP subscription (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ hepsubId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
