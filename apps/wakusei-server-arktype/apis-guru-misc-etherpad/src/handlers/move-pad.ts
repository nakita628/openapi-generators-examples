import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMovePad = os
  .route({ method: 'GET', path: '/movePad', successDescription: 'ok (code 0)' })
  .input(
    type({
      'sourceID?': type('string'),
      'destinationID?': type('string'),
      'force?': type('string'),
    }),
  )
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMovePad = os
  .route({ method: 'POST', path: '/movePad', successDescription: 'ok (code 0)' })
  .input(
    type({
      'sourceID?': type('string'),
      'destinationID?': type('string'),
      'force?': type('string'),
    }),
  )
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
