import { os } from '@orpc/server'
import * as v from 'valibot'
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
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
      'filter[profile]': v.optional(v.string()),
      'filter[hepid]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'filter[hep_alias]': v.optional(v.string()),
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
  .input(v.object({ hepsubId: v.string() }))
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
    v.object({
      hepsubId: v.string(),
      guid: v.optional(v.string()),
      profile: v.optional(v.string()),
      hepid: v.optional(v.pipe(v.number(), v.integer())),
      hep_alias: v.optional(v.string()),
      version: v.optional(v.pipe(v.number(), v.integer())),
      mapping: v.optional(v.object({})),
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
  .input(v.object({ hepsubId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
