import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ 'id?': type('string') })),
  postRiddle: oc
    .route({
      method: 'POST',
      path: '/riddle',
      tags: ['Private Riddles'],
      description:
        "Create a random Riddle entry. Same as 'PUT' but can be used when some of the client libraries don't support 'PUT'.",
      successDescription: '200  response',
    })
    .input(type({ question: type('string'), category: type('string'), answer: type('string') })),
  putRiddle: oc
    .route({
      method: 'PUT',
      path: '/riddle',
      tags: ['Private Riddles'],
      description: 'Create a random Riddle entry.',
      successDescription: '200  response',
    })
    .input(type({ question: type('string'), category: type('string'), answer: type('string') })),
  deleteRiddle: oc
    .route({
      method: 'DELETE',
      path: '/riddle',
      tags: ['Private Riddles'],
      description: 'Create a random Riddle entry.',
      successDescription: '200  response',
    })
    .input(type({ id: type('string') })),
  getRiddleRandom: oc
    .route({
      method: 'GET',
      path: '/riddle/random',
      tags: ['Random Riddle'],
      description: 'Get a random riddle for a given category(optional)',
      successDescription: '200  response',
    })
    .input(type({ 'category?': type('string') })),
  getRiddleSearch: oc
    .route({
      method: 'GET',
      path: '/riddle/search',
      tags: ['Random Riddle'],
      description:
        'Search for random riddle which has the text in the query, for a given category(optional).',
      successDescription: '200  response',
    })
    .input(type({ 'query?': type('string'), 'category?': type('string') })),
}
