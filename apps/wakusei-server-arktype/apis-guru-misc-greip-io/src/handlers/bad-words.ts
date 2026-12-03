import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBadWords = os
  .route({
    method: 'GET',
    path: '/badWords',
    description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
  })
  .input(
    type({
      key: type('string'),
      text: type('string'),
      'listBadWords?': type('string'),
      'scoreOnly?': type('string'),
      'format?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
