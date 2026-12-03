import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      'filter[profile]': z.string().exactOptional(),
      'filter[hepid]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'filter[hep_alias]': z.string().exactOptional(),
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
  .input(z.object({ hepsubId: z.string() }))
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
    z.object({
      hepsubId: z.string(),
      guid: z.string().exactOptional(),
      profile: z.string().exactOptional(),
      hepid: z.int().exactOptional(),
      hep_alias: z.string().exactOptional(),
      version: z.int().exactOptional(),
      mapping: z.object({}).exactOptional(),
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
  .input(z.object({ hepsubId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
