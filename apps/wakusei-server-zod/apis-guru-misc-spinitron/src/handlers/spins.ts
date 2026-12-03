import { os } from '@orpc/server'
import * as z from 'zod'
import { BaseIndexResponseSchema, SpinSchema } from '../components'

export const getSpins = os
  .route({
    method: 'GET',
    path: '/spins',
    tags: ['Spin'],
    summary: 'Returns spins optionally filtered by {start} and/or {end} datetimes',
    description:
      'Get Spins optionally filtered by a datetime range. Only past Spins will be returned.\n',
    successDescription: 'The spins',
  })
  .input(
    z.object({
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      playlist_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      show_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(20)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      BaseIndexResponseSchema,
      z.object({ items: z.array(SpinSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpins = os
  .route({
    method: 'POST',
    path: '/spins',
    tags: ['Spin'],
    summary: 'Log a Spin',
    description: 'An endpoint for automation systems to log spins into the spin table.',
    successStatus: 201,
    successDescription: 'The new created Spin.',
  })
  .output(SpinSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpinsId = os
  .route({
    method: 'GET',
    path: '/spins/{id}',
    tags: ['Spin'],
    summary: 'Get a Spin by id',
    successDescription: 'The spin',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(SpinSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
