import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeVcenterClientsResponseSchema } from '../components'

export const getDescribeVcenterClients = os
  .route({
    method: 'GET',
    path: '/DescribeVcenterClients',
    description: 'Returns a list of the installed vCenter clients.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z.string().min(0).max(2048).exactOptional(),
    }),
  )
  .output(DescribeVcenterClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
