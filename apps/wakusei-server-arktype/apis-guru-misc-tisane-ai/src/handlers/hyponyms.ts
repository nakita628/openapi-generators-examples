import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHyponyms = os
  .route({
    method: 'GET',
    path: '/hyponyms',
    tags: ['Language Model Direct Access'],
    summary: 'List hyponyms',
    description:
      'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
    successDescription: 'response',
  })
  .input(type({ 'family?': type('string'), 'maxLevel?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
