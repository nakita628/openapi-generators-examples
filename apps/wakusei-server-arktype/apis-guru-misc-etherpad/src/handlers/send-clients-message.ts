import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSendClientsMessage = os
  .route({
    method: 'GET',
    path: '/sendClientsMessage',
    tags: ['pad'],
    summary: 'sends a custom message of type msg to the pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'msg?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSendClientsMessage = os
  .route({
    method: 'POST',
    path: '/sendClientsMessage',
    tags: ['pad'],
    summary: 'sends a custom message of type msg to the pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'msg?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
