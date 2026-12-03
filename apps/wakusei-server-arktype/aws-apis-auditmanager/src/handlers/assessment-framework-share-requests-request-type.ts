import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAssessmentFrameworkShareRequestsResponseSchema } from '../components'

export const getAssessmentFrameworkShareRequestsRequestType = os
  .route({
    method: 'GET',
    path: '/assessmentFrameworkShareRequests#requestType',
    description:
      ' Returns a list of sent or received share requests for custom frameworks in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    type({
      requestType: type("'SENT' | 'RECEIVED'"),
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
  .output(ListAssessmentFrameworkShareRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
