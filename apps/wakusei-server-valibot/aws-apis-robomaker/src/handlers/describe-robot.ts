import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeRobotResponseSchema } from '../components'

export const postDescribeRobot = os
  .route({
    method: 'POST',
    path: '/describeRobot',
    description:
      '<p>Describes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      robot: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the robot to be described.'),
      ),
    }),
  )
  .output(DescribeRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
