import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDetachInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DetachInternetGateway',
    description:
      'Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InternetGatewayId: type('string'),
      VpcId: type('string'),
      Action: type("'DetachInternetGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DetachInternetGateway',
    description:
      'Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DetachInternetGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
