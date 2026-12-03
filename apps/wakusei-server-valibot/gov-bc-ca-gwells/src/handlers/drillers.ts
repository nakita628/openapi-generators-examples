import { os } from '@orpc/server'
import * as v from 'valibot'
import { PersonListSchema, PersonNameSchema } from '../components'

export const getDrillers = os
  .route({
    method: 'GET',
    path: '/drillers/',
    tags: ['drillers'],
    description: 'Returns a list of all person records',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(PersonListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrillersNames = os
  .route({
    method: 'GET',
    path: '/drillers/names/',
    tags: ['drillers'],
    description: 'Search for a person in the Register',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(PersonNameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrillersPersonGuidFiles = os
  .route({
    method: 'GET',
    path: '/drillers/{person_guid}/files/',
    tags: ['drillers'],
    description: 'list files found for the aquifer identified in the uri',
  })
  .input(v.object({ person_guid: v.string() }))
  .output(
    v.partial(
      v.object({
        private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
        public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
