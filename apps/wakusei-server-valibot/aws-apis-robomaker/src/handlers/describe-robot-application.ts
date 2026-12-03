import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeRobotApplicationResponseSchema } from '../components'

export const postDescribeRobotApplication = os
  .route({
    method: 'POST',
    path: '/describeRobotApplication',
    description: 'Describes a robot application.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the robot application.'),
      ),
      applicationVersion: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(\$LATEST)|[0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The version of the robot application to describe.'),
        ),
      ),
    }),
  )
  .output(DescribeRobotApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
