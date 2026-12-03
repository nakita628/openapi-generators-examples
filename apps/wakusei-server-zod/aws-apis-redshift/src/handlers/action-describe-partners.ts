import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribePartners = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePartners',
    description: 'Returns information about the partner integrations defined for a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AccountId: z
        .string()
        .regex(/^[0-9]+$/)
        .length(12),
      ClusterIdentifier: z
        .string()
        .regex(/^[a-zA-Z0-9\-]+$/)
        .max(63),
      DatabaseName: z
        .string()
        .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
        .max(127)
        .exactOptional(),
      PartnerName: z
        .string()
        .regex(/^[a-zA-Z0-9\-_]+$/)
        .max(255)
        .exactOptional(),
      Action: z.literal('DescribePartners'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePartners = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePartners',
    description: 'Returns information about the partner integrations defined for a cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribePartners'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
