import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'ProductArn?': type('string').and(/.*\S.*/),
    }),
  )
  .output(DescribeProductsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
