import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeWorldResponseSchema } from '../components'

export const postDescribeWorld = os
  .route({
    method: 'POST',
    path: '/describeWorld',
    description: 'Describes a world.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      world: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world you want to describe.'),
      ),
    }),
  )
  .output(DescribeWorldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
