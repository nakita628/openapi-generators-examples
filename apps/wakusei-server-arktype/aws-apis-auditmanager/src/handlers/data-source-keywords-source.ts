import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      source: type(
        "'AWS_Cloudtrail' | 'AWS_Config' | 'AWS_Security_Hub' | 'AWS_API_Call' | 'MANUAL'",
      ),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9+\/=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Max results in the page.'),
    }),
  )
  .output(ListKeywordsForDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
