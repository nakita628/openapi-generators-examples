import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeWorldGenerationJobResponseSchema } from '../components'

export const postDescribeWorldGenerationJob = os
  .route({
    method: 'POST',
    path: '/describeWorldGenerationJob',
    description: 'Describes a world generation job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world generation job to describe.'),
    }),
  )
  .output(DescribeWorldGenerationJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
