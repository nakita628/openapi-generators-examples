import { os } from '@orpc/server'
import * as z from 'zod'

export const getUuid = os
  .route({
    method: 'GET',
    path: '/uuid',
    tags: ['UUID Generation'],
    description: 'Generate a random UUID (v4).',
    successDescription: '200  response',
  })
  .input(
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUuid = os
  .route({
    method: 'POST',
    path: '/uuid',
    tags: ['UUID Parsing'],
    description: 'Parse a UUID string and return its version and check whether it is valid.',
    successDescription: '200  response',
  })
  .input(z.object({ uuidstr: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUuidVersionVersion = os
  .route({
    method: 'GET',
    path: '/uuid/version/{version}',
    tags: ['UUID Generation'],
    description: 'Generate a random UUID (v4).',
    successDescription: '200  response',
  })
  .input(
    z.object({
      version: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      type: z.string().exactOptional(),
      text: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
