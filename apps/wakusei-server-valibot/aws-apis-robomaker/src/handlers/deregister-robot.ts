import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeregisterRobotResponseSchema } from '../components'

export const postDeregisterRobot = os
  .route({
    method: 'POST',
    path: '/deregisterRobot',
    description:
      '<p>Deregisters a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      fleet: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the fleet.'),
      ),
      robot: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the robot.'),
      ),
    }),
  )
  .output(DeregisterRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
