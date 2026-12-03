import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionGetSubnetCidrReservations = os
  .route({
    method: 'GET',
    path: '/#Action=GetSubnetCidrReservations',
    description: 'Gets information about the subnet CIDR reservations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      SubnetId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      Action: z.literal('GetSubnetCidrReservations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSubnetCidrReservations = os
  .route({
    method: 'POST',
    path: '/#Action=GetSubnetCidrReservations',
    description: 'Gets information about the subnet CIDR reservations.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('GetSubnetCidrReservations'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
