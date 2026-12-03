import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeprovisionPublicIpv4PoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeprovisionPublicIpv4PoolCidr',
    description: 'Deprovision a CIDR from a public IPv4 pool.',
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
      PoolId: v.string(),
      Cidr: v.string(),
      Action: v.literal('DeprovisionPublicIpv4PoolCidr'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeprovisionPublicIpv4PoolCidr = os
  .route({
    method: 'POST',
    path: '/#Action=DeprovisionPublicIpv4PoolCidr',
    description: 'Deprovision a CIDR from a public IPv4 pool.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeprovisionPublicIpv4PoolCidr'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
