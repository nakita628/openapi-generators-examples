import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRiddle = os
  .route({
    method: 'GET',
    path: '/riddle',
    tags: ['Private Riddles'],
    description:
      'Get a Riddle entry for a given id. Retrieves a riddle question and answer based on the id.',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRiddle = os
  .route({
    method: 'POST',
    path: '/riddle',
    tags: ['Private Riddles'],
    description:
      "Create a random Riddle entry. Same as 'PUT' but can be used when some of the client libraries don't support 'PUT'.",
    successDescription: '200  response',
  })
  .input(v.object({ question: v.string(), category: v.string(), answer: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRiddle = os
  .route({
    method: 'PUT',
    path: '/riddle',
    tags: ['Private Riddles'],
    description: 'Create a random Riddle entry.',
    successDescription: '200  response',
  })
  .input(v.object({ question: v.string(), category: v.string(), answer: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRiddle = os
  .route({
    method: 'DELETE',
    path: '/riddle',
    tags: ['Private Riddles'],
    description: 'Create a random Riddle entry.',
    successDescription: '200  response',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRiddleRandom = os
  .route({
    method: 'GET',
    path: '/riddle/random',
    tags: ['Random Riddle'],
    description: 'Get a random riddle for a given category(optional)',
    successDescription: '200  response',
  })
  .input(v.object({ category: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRiddleSearch = os
  .route({
    method: 'GET',
    path: '/riddle/search',
    tags: ['Random Riddle'],
    description:
      'Search for random riddle which has the text in the query, for a given category(optional).',
    successDescription: '200  response',
  })
  .input(v.object({ query: v.optional(v.string()), category: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
