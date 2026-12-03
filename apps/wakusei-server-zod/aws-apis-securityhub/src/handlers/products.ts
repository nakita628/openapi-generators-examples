import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeProductsResponseSchema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    description:
      '<p>Returns information about product integrations in Security Hub.</p> <p>You can optionally provide an integration ARN. If you provide an integration ARN, then the results only include that integration.</p> <p>If you do not provide an integration ARN, then the results include all of the available product integrations. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      ProductArn: z
        .string()
        .regex(/.*\S.*/)
        .exactOptional(),
    }),
  )
  .output(DescribeProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
