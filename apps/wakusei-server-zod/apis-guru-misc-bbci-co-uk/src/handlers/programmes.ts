import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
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
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
