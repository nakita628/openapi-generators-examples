import { os } from '@orpc/server'
import * as z from 'zod'

export const postScope = os
  .route({
    method: 'POST',
    path: '/scope',
    tags: ['scope', 'post'],
    description:
      'scope verification request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      test: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      job: z.string().meta({ description: '20-character ID' }).exactOptional(),
      status: z.string().meta({ description: 'waiting' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScopeJob = os
  .route({
    method: 'GET',
    path: '/scope/{job}',
    tags: ['scope', 'get'],
    description: 'get the status / current content of a verification job',
    successDescription: 'Successful response (JWT)',
  })
  .input(z.object({ job: z.string() }))
  .output(
    z.object({
      exp: z.int().exactOptional(),
      field: z.string().exactOptional(),
      sub: z
        .string()
        .meta({ description: 'base64safe encoded public signing key' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScopeJob = os
  .route({
    method: 'POST',
    path: '/scope/{job}',
    tags: ['scope', 'post'],
    description: 'this is a scope confirmation',
    successStatus: 202,
    successDescription: 'Successfully confirmed',
  })
  .input(z.object({ job: z.string() }))
  .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScopeJob = os
  .route({
    method: 'PUT',
    path: '/scope/{job}',
    tags: ['scope', 'put'],
    description:
      'authority updates a JWT with its signature\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successDescription: 'Successfully updated',
  })
  .input(z.object({ job: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScopeJob = os
  .route({
    method: 'DELETE',
    path: '/scope/{job}',
    tags: ['scope', 'delete'],
    description: 'delete a verification job',
    successDescription: 'Successfully deleted',
  })
  .input(z.object({ job: z.string() }))
  .output(z.object({ status: z.string().meta({ description: 'done' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
