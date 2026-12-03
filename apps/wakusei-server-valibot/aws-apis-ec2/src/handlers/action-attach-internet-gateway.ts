import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAttachInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=AttachInternetGateway',
    description:
      'Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InternetGatewayId: v.string(),
      VpcId: v.string(),
      Action: v.literal('AttachInternetGateway'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('AttachInternetGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
