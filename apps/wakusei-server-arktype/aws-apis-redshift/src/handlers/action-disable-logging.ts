import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisableLogging = os
  .route({
    method: 'GET',
    path: '/#Action=DisableLogging',
    description:
      'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DisableLogging'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableLogging = os
  .route({
    method: 'POST',
    path: '/#Action=DisableLogging',
    description:
      'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisableLogging'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
