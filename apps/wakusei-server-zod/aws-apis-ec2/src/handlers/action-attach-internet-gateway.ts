import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAttachInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=AttachInternetGateway',
    description:
      'Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information about your VPC and internet gateway, see the <a href="https://docs.aws.amazon.com/vpc/latest/userguide/">Amazon Virtual Private Cloud User Guide</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InternetGatewayId: z.string(),
      VpcId: z.string(),
      Action: z.literal('AttachInternetGateway'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('AttachInternetGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
