import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeRobotApplicationResponseSchema } from '../components'

export const postDescribeRobotApplication = os
  .route({
    method: 'POST',
    path: '/describeRobotApplication',
    description: 'Describes a robot application.',
    successDescription: 'Success',
  })
  .input(
    type({
      application: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (ARN) of the robot application.'),
      'applicationVersion?': type('string')
        .and(/(\$LATEST)|[0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The version of the robot application to describe.'),
    }),
  )
  .output(DescribeRobotApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
