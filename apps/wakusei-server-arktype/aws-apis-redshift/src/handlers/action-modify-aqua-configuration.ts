import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyAquaConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAquaConfiguration',
    description:
      'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'AquaConfigurationStatus?': type("'enabled' | 'disabled' | 'auto'"),
      Action: type("'ModifyAquaConfiguration'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyAquaConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyAquaConfiguration',
    description:
      'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyAquaConfiguration'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
