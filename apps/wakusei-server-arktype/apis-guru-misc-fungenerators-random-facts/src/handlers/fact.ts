import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFact = os
  .route({
    method: 'GET',
    path: '/fact',
    tags: ['Random Facts', 'Private Facts'],
    description: 'Get a Fact belonging to the id.',
    successDescription: '200  response',
  })
  .input(type({ 'id?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFact = os
  .route({
    method: 'PUT',
    path: '/fact',
    tags: ['Private Facts'],
    description: 'Add a Fact entry to the database (private collection).',
    successDescription: '200  response',
  })
  .input(
    type({
      fact: type('string'),
      category: type('string'),
      subcategory: type('string'),
      tags: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFact = os
  .route({
    method: 'DELETE',
    path: '/fact',
    tags: ['Private Facts'],
    description: 'Delete a Fact entry identified by the id.',
    successDescription: '200  response',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactCategories = os
  .route({
    method: 'GET',
    path: '/fact/categories',
    tags: ['Random Facts'],
    description: 'Get a random Fact.',
    successDescription: '200  response',
  })
  .input(
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactFod = os
  .route({
    method: 'GET',
    path: '/fact/fod',
    tags: ['Fact of the day'],
    description: 'Get fact of the day for the given category.',
    successDescription: '200  response',
  })
  .input(type({ 'category?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactFodCategories = os
  .route({
    method: 'GET',
    path: '/fact/fod/categories',
    tags: ['Fact of the day'],
    description: 'Get the list of supported fact of the day categories.',
    successDescription: '200  response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactNumbers = os
  .route({
    method: 'GET',
    path: '/fact/numbers',
    tags: ['Number Facts'],
    description: 'Get a random fact about a number',
    successDescription: '200 Success response',
  })
  .input(
    type({
      number: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactOnthisdayBorn = os
  .route({
    method: 'GET',
    path: '/fact/onthisday/born',
    tags: ['On this day'],
    description:
      'Returns a random ( famous/ relatively famous ) person born on a given day and month',
    successDescription: '200  response',
  })
  .input(type({ 'month?': type('string'), 'day?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactOnthisdayDied = os
  .route({
    method: 'GET',
    path: '/fact/onthisday/died',
    tags: ['On this day'],
    description:
      'Returns a random ( famous/ relatively famous ) person died on a given day and month',
    successDescription: '200  response',
  })
  .input(type({ 'month?': type('string'), 'day?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactOnthisdayEvent = os
  .route({
    method: 'GET',
    path: '/fact/onthisday/event',
    tags: ['On this day'],
    description:
      'Returns a random ( famous/ relatively famous ) historic event on a given day and month',
    successDescription: '200  response',
  })
  .input(type({ 'month?': type('string'), 'day?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactRandom = os
  .route({
    method: 'GET',
    path: '/fact/random',
    tags: ['Random Facts'],
    description: 'Get a random Fact for a given category(optional) and subcategory(optional).',
    successDescription: '200  response',
  })
  .input(type({ 'category?': type('string'), 'subcategory?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFactSearch = os
  .route({
    method: 'GET',
    path: '/fact/search',
    tags: ['Random Facts'],
    description:
      'Search for random Fact which has the text in the query, for a given category(optional) and subcategory(optional).',
    successDescription: '200  response',
  })
  .input(
    type({ 'query?': type('string'), 'category?': type('string'), 'subcategory?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
