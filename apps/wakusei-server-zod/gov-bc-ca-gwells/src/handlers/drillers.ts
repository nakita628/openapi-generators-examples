import { os } from '@orpc/server'
import * as z from 'zod'
import { PersonListSchema, PersonNameSchema } from '../components'

export const getDrillers = os
  .route({
    method: 'GET',
    path: '/drillers/',
    tags: ['drillers'],
    description: 'Returns a list of all person records',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PersonListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrillersNames = os
  .route({
    method: 'GET',
    path: '/drillers/names/',
    tags: ['drillers'],
    description: 'Search for a person in the Register',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(PersonNameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrillersPersonGuidFiles = os
  .route({
    method: 'GET',
    path: '/drillers/{person_guid}/files/',
    tags: ['drillers'],
    description: 'list files found for the aquifer identified in the uri',
  })
  .input(z.object({ person_guid: z.string() }))
  .output(
    z.object({
      private: z
        .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
        .exactOptional(),
      public: z
        .array(z.object({ name: z.string().exactOptional(), url: z.string().exactOptional() }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
