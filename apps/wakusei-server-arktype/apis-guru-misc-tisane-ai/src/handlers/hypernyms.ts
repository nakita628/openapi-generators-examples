import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHypernyms = os
  .route({
    method: 'GET',
    path: '/hypernyms',
    tags: ['Language Model Direct Access'],
    summary: 'List hypernyms',
    description:
      'Lists all hypernyms related to a family. A hypernym is a parent concent. E.g. "vehicle" is a hypernym of "truck".',
    successDescription: 'Hypernyms of Darth Vader',
  })
  .input(type({ 'family?': type('string'), 'maxLevel?': type('string') }))
  .output(type(type('number | string').array()).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
