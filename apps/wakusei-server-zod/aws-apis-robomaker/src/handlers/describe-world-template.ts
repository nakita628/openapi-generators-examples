import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeWorldTemplateResponseSchema } from '../components'

export const postDescribeWorldTemplate = os
  .route({
    method: 'POST',
    path: '/describeWorldTemplate',
    description: 'Describes a world template.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      template: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The Amazon Resource Name (arn) of the world template you want to describe.',
        }),
    }),
  )
  .output(DescribeWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
