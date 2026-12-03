import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteInternetGateway',
    description:
      'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InternetGatewayId: type('string'),
      Action: type("'DeleteInternetGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteInternetGateway',
    description:
      'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteInternetGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
