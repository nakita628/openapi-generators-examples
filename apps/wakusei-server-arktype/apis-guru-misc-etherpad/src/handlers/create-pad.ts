import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreatePad = os
  .route({
    method: 'GET',
    path: '/createPad',
    tags: ['pad'],
    description:
      'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreatePad = os
  .route({
    method: 'POST',
    path: '/createPad',
    tags: ['pad'],
    description:
      'creates a new (non-group) pad. Note that if you need to create a group Pad, you should call createGroupPad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
