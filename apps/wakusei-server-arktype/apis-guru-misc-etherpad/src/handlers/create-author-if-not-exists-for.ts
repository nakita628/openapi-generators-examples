import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateAuthorIfNotExistsFor = os
  .route({
    method: 'GET',
    path: '/createAuthorIfNotExistsFor',
    tags: ['author'],
    summary: 'this functions helps you to map your application author ids to Etherpad author ids',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorMapper?': type('string'), 'name?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateAuthorIfNotExistsFor = os
  .route({
    method: 'POST',
    path: '/createAuthorIfNotExistsFor',
    tags: ['author'],
    summary: 'this functions helps you to map your application author ids to Etherpad author ids',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorMapper?': type('string'), 'name?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
