import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAttachInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=AttachInternetGateway',
    description:
      'Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      InternetGatewayId: type('string'),
      VpcId: type('string'),
      Action: type("'AttachInternetGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=AttachInternetGateway',
    description:
      'Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AttachInternetGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
