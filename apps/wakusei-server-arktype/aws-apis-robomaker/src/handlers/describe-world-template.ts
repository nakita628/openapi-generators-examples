import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeWorldTemplateResponseSchema } from '../components'

export const postDescribeWorldTemplate = os
  .route({
    method: 'POST',
    path: '/describeWorldTemplate',
    description: 'Describes a world template.',
    successDescription: 'Success',
  })
  .input(
    type({
      template: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world template you want to describe.'),
    }),
  )
  .output(DescribeWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
