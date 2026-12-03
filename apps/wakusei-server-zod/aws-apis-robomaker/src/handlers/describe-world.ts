import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeWorldResponseSchema } from '../components'

export const postDescribeWorld = os
  .route({
    method: 'POST',
    path: '/describeWorld',
    description: 'Describes a world.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      world: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (arn) of the world you want to describe.' }),
    }),
  )
  .output(DescribeWorldResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
