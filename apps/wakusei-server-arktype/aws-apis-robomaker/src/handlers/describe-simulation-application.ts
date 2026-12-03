import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeSimulationApplicationResponseSchema } from '../components'

export const postDescribeSimulationApplication = os
  .route({
    method: 'POST',
    path: '/describeSimulationApplication',
    description: 'Describes a simulation application.',
    successDescription: 'Success',
  })
  .input(
    type({
      application: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The application information for the simulation application.'),
      'applicationVersion?': type('string')
        .and(/(\$LATEST)|[0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The version of the simulation application to describe.'),
    }),
  )
  .output(DescribeSimulationApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
