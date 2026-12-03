import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeWorldResponseSchema } from '../components'

export const postDescribeWorld = os
  .route({
    method: 'POST',
    path: '/describeWorld',
    description: 'Describes a world.',
    successDescription: 'Success',
  })
  .input(
    type({
      world: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world you want to describe.'),
    }),
  )
  .output(DescribeWorldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
