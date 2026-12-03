import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAssessmentFrameworksResponseSchema } from '../components'

export const getAssessmentFrameworksFrameworkType = os
  .route({
    method: 'GET',
    path: '/assessmentFrameworks#frameworkType',
    description:
      ' Returns a list of the frameworks that are available in the Audit Manager framework library. ',
    successDescription: 'Success',
  })
  .input(
    type({
      frameworkType: type("'Standard' | 'Custom'"),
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
  .output(ListAssessmentFrameworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
