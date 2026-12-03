import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      continueFrom: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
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
