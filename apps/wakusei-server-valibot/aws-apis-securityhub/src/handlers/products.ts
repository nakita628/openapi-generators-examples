import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      ProductArn: v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
    }),
  )
  .output(DescribeProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
