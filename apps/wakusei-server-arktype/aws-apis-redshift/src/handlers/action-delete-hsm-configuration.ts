import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteHsmConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteHsmConfiguration',
    description: 'Deletes the specified Amazon Redshift HSM configuration.',
    successDescription: 'Success',
  })
  .input(
    type({
      HsmConfigurationIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteHsmConfiguration'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteHsmConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteHsmConfiguration',
    description: 'Deletes the specified Amazon Redshift HSM configuration.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteHsmConfiguration'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
