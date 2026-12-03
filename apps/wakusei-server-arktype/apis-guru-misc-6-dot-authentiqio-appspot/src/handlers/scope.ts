import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'test?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'job?': type('string').describe('20-character ID'),
      'status?': type('string').describe('waiting'),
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
  .input(type({ job: type('string') }))
  .output(
    type({
      'exp?': 'number.integer',
      'field?': 'string',
      'sub?': type('string').describe('base64safe encoded public signing key'),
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
  .input(type({ job: type('string') }))
  .output(type({ 'status?': type('string').describe('confirmed') }))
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
  .input(type({ job: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScopeJob = os
  .route({
    method: 'DELETE',
    path: '/scope/{job}',
    tags: ['scope', 'delete'],
    description: 'delete a verification job',
    successDescription: 'Successfully deleted',
  })
  .input(type({ job: type('string') }))
  .output(type({ 'status?': type('string').describe('done') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
