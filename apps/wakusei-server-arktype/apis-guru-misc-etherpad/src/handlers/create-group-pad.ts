import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateGroupPad = os
  .route({
    method: 'GET',
    path: '/createGroupPad',
    tags: ['group'],
    summary: 'creates a new pad in this group',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string'), 'padName?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateGroupPad = os
  .route({
    method: 'POST',
    path: '/createGroupPad',
    tags: ['group'],
    summary: 'creates a new pad in this group',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string'), 'padName?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
