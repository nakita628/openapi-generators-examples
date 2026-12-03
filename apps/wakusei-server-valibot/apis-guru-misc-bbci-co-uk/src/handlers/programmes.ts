import { os } from '@orpc/server'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const getProgrammesPid = os
  .route({
    method: 'GET',
    path: '/programmes/{pid}',
    tags: ['Programmes (TLEOs)'],
    summary: 'Programme for a given pid.',
    description: 'Get the programme for a given programme identifier.',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      initial_child_count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProgrammesPidEpisodes = os
  .route({
    method: 'GET',
    path: '/programmes/{pid}/episodes',
    tags: ['Episodes'],
    summary: 'Child episodes for a given programme pid.',
    description: 'Get the child episodes belonging to a given programme identifier.',
    successDescription: 'Default response',
  })
  .input(
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      initial_child_count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
