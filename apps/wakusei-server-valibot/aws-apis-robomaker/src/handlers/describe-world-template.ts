import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeWorldTemplateResponseSchema } from '../components'

export const postDescribeWorldTemplate = os
  .route({
    method: 'POST',
    path: '/describeWorldTemplate',
    description: 'Describes a world template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      template: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world template you want to describe.'),
      ),
    }),
  )
  .output(DescribeWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
