import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRetrieveEnvironmentInfo = os
  .route({
    method: 'GET',
    path: '/#Action=RetrieveEnvironmentInfo',
    description:
      '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      InfoType: type("'tail' | 'bundle'"),
      Action: type("'RetrieveEnvironmentInfo'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRetrieveEnvironmentInfo = os
  .route({
    method: 'POST',
    path: '/#Action=RetrieveEnvironmentInfo',
    description:
      '<p>Retrieves the compiled information from a <a>RequestEnvironmentInfo</a> request.</p> <p>Related Topics</p> <ul> <li> <p> <a>RequestEnvironmentInfo</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RetrieveEnvironmentInfo'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
