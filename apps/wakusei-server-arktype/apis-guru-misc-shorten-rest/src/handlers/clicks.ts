import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClickModelPgSchema, ClicksFilterModelSchema, GetClicksModelSchema } from '../components'

export const getClicks = os
  .route({
    method: 'GET',
    path: '/clicks',
    tags: ['Click'],
    summary: 'Get clicks',
    description:
      'Retrieve the raw click data for your account. Clicks are retrieved by creation date in descending order. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
    successDescription: 'returns Array of Click models, also returns lastId',
  })
  .input(
    type({
      'continueFrom?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  )
  .output(GetClicksModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClicksPg = os
  .route({
    method: 'POST',
    path: '/clicks/pg',
    tags: ['Statistics'],
    summary: 'Get clicks statistics',
    description:
      'Retrieve the raw click statistics for your account. Clicks are retrieved by creation date in descending order.',
    successDescription: 'returns Array of Click models, also returns lastId',
  })
  .input(ClicksFilterModelSchema)
  .output(ClickModelPgSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
