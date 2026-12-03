import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListContactFlowModulesResponseSchema } from '../components'

export const getContactFlowModulesSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/contact-flow-modules-summary/{InstanceId}',
    description:
      'Provides information about the flow modules for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'state?': type("'ACTIVE' | 'ARCHIVED'"),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListContactFlowModulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
