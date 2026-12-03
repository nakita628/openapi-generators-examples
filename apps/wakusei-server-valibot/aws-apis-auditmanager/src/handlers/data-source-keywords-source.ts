import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListKeywordsForDataSourceResponseSchema } from '../components'

export const getDataSourceKeywordsSource = os
  .route({
    method: 'GET',
    path: '/dataSourceKeywords#source',
    description:
      ' Returns a list of keywords that are pre-mapped to the specified control data source. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      source: v.picklist([
        'AWS_Cloudtrail',
        'AWS_Config',
        'AWS_Security_Hub',
        'AWS_API_Call',
        'MANUAL',
      ]),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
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
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListKeywordsForDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
