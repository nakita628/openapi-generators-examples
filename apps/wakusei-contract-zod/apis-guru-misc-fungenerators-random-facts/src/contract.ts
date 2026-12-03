import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getFact: oc
    .route({
      method: 'GET',
      path: '/fact',
      tags: ['Random Facts', 'Private Facts'],
      description: 'Get a Fact belonging to the id.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string().exactOptional() })),
  putFact: oc
    .route({
      method: 'PUT',
      path: '/fact',
      tags: ['Private Facts'],
      description: 'Add a Fact entry to the database (private collection).',
      successDescription: '200  response',
    })
    .input(
      z.object({
        fact: z.string(),
        category: z.string(),
        subcategory: z.string(),
        tags: z.string(),
      }),
    ),
  deleteFact: oc
    .route({
      method: 'DELETE',
      path: '/fact',
      tags: ['Private Facts'],
      description: 'Delete a Fact entry identified by the id.',
      successDescription: '200  response',
    })
    .input(z.object({ id: z.string() })),
  getFactCategories: oc
    .route({
      method: 'GET',
      path: '/fact/categories',
      tags: ['Random Facts'],
      description: 'Get a random Fact.',
      successDescription: '200  response',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getFactFod: oc
    .route({
      method: 'GET',
      path: '/fact/fod',
      tags: ['Fact of the day'],
      description: 'Get fact of the day for the given category.',
      successDescription: '200  response',
    })
    .input(z.object({ category: z.string().exactOptional() })),
  getFactFodCategories: oc.route({
    method: 'GET',
    path: '/fact/fod/categories',
    tags: ['Fact of the day'],
    description: 'Get the list of supported fact of the day categories.',
    successDescription: '200  response',
  }),
  getFactNumbers: oc
    .route({
      method: 'GET',
      path: '/fact/numbers',
      tags: ['Number Facts'],
      description: 'Get a random fact about a number',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getFactOnthisdayBorn: oc
    .route({
      method: 'GET',
      path: '/fact/onthisday/born',
      tags: ['On this day'],
      description:
        'Returns a random ( famous/ relatively famous ) person born on a given day and month',
      successDescription: '200  response',
    })
    .input(z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() })),
  getFactOnthisdayDied: oc
    .route({
      method: 'GET',
      path: '/fact/onthisday/died',
      tags: ['On this day'],
      description:
        'Returns a random ( famous/ relatively famous ) person died on a given day and month',
      successDescription: '200  response',
    })
    .input(z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() })),
  getFactOnthisdayEvent: oc
    .route({
      method: 'GET',
      path: '/fact/onthisday/event',
      tags: ['On this day'],
      description:
        'Returns a random ( famous/ relatively famous ) historic event on a given day and month',
      successDescription: '200  response',
    })
    .input(z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() })),
  getFactRandom: oc
    .route({
      method: 'GET',
      path: '/fact/random',
      tags: ['Random Facts'],
      description: 'Get a random Fact for a given category(optional) and subcategory(optional).',
      successDescription: '200  response',
    })
    .input(
      z.object({ category: z.string().exactOptional(), subcategory: z.string().exactOptional() }),
    ),
  getFactSearch: oc
    .route({
      method: 'GET',
      path: '/fact/search',
      tags: ['Random Facts'],
      description:
        'Search for random Fact which has the text in the query, for a given category(optional) and subcategory(optional).',
      successDescription: '200  response',
    })
    .input(
      z.object({
        query: z.string().exactOptional(),
        category: z.string().exactOptional(),
        subcategory: z.string().exactOptional(),
      }),
    ),
}
