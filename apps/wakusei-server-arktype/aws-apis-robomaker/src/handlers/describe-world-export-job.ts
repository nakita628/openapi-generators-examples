import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeWorldExportJobResponseSchema } from '../components'

export const postDescribeWorldExportJob = os
  .route({
    method: 'POST',
    path: '/describeWorldExportJob',
    description: 'Describes a world export job.',
    successDescription: 'Success',
  })
  .input(
    type({
      job: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world export job to describe.'),
    }),
  )
  .output(DescribeWorldExportJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
