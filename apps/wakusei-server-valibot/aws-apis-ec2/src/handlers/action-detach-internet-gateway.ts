import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDetachInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DetachInternetGateway',
    description:
      'Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses.',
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
      Action: v.literal('DetachInternetGateway'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DetachInternetGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
