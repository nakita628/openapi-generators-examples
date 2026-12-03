import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDetachInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DetachInternetGateway',
    description:
      'Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InternetGatewayId: z.string(),
      VpcId: z.string(),
      Action: z.literal('DetachInternetGateway'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DetachInternetGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
