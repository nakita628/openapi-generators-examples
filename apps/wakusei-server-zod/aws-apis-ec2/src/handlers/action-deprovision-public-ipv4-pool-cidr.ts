import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeprovisionPublicIpv4PoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeprovisionPublicIpv4PoolCidr',
    description: 'Deprovision a CIDR from a public IPv4 pool.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      PoolId: z.string(),
      Cidr: z.string(),
      Action: z.literal('DeprovisionPublicIpv4PoolCidr'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeprovisionPublicIpv4PoolCidr'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
