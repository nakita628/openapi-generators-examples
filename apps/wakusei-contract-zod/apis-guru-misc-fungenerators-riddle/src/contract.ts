import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getRiddle: oc
    .route({
      method: 'GET',
      path: '/riddle',
      tags: ['Private Riddles'],
      description:
        'Get a Riddle entry for a given id. Retrieves a riddle question and answer based on the id.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string().exactOptional() })),
  postRiddle: oc
    .route({
      method: 'POST',
      path: '/riddle',
      tags: ['Private Riddles'],
      description:
        "Create a random Riddle entry. Same as 'PUT' but can be used when some of the client libraries don't support 'PUT'.",
      successDescription: '200  response',
    })
    .input(z.object({ question: z.string(), category: z.string(), answer: z.string() })),
  putRiddle: oc
    .route({
      method: 'PUT',
      path: '/riddle',
      tags: ['Private Riddles'],
      description: 'Create a random Riddle entry.',
      successDescription: '200  response',
    })
    .input(z.object({ question: z.string(), category: z.string(), answer: z.string() })),
  deleteRiddle: oc
    .route({
      method: 'DELETE',
      path: '/riddle',
      tags: ['Private Riddles'],
      description: 'Create a random Riddle entry.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string() })),
  getRiddleRandom: oc
    .route({
      method: 'GET',
      path: '/riddle/random',
      tags: ['Random Riddle'],
      description: 'Get a random riddle for a given category(optional)',
      successDescription: '200  response',
    })
    .input(z.object({ category: z.string().exactOptional() })),
  getRiddleSearch: oc
    .route({
      method: 'GET',
      path: '/riddle/search',
      tags: ['Random Riddle'],
      description:
        'Search for random riddle which has the text in the query, for a given category(optional).',
      successDescription: '200  response',
    })
    .input(z.object({ query: z.string().exactOptional(), category: z.string().exactOptional() })),
}
