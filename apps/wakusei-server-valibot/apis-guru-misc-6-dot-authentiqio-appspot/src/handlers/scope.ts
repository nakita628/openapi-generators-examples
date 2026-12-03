import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      test: v.optional(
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
  .output(
    v.partial(
      v.object({
        job: v.pipe(v.string(), v.description('20-character ID')),
        status: v.pipe(v.string(), v.description('waiting')),
      }),
    ),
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
  .input(v.object({ job: v.string() }))
  .output(
    v.partial(
      v.object({
        exp: v.pipe(v.number(), v.integer()),
        field: v.string(),
        sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
      }),
    ),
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
  .input(v.object({ job: v.string() }))
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })))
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
  .input(v.object({ job: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScopeJob = os
  .route({
    method: 'DELETE',
    path: '/scope/{job}',
    tags: ['scope', 'delete'],
    description: 'delete a verification job',
    successDescription: 'Successfully deleted',
  })
  .input(v.object({ job: v.string() }))
  .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
