import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSuiteRunsResponseSchema } from '../components'

export const getSuiteRuns = os
  .route({
    method: 'GET',
    path: '/suiteRuns',
    description:
      '<p>Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite, or the runs of a specific version of the test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteRuns</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'suiteDefinitionId?': type('string')
        .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'suiteDefinitionVersion?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
      ),
    }),
  )
  .output(ListSuiteRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
