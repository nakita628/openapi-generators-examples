import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSetPublicStatus = os
  .route({
    method: 'GET',
    path: '/setPublicStatus',
    tags: ['pad'],
    summary: 'sets a boolean for the public status of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'publicStatus?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetPublicStatus = os
  .route({
    method: 'POST',
    path: '/setPublicStatus',
    tags: ['pad'],
    summary: 'sets a boolean for the public status of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'publicStatus?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
