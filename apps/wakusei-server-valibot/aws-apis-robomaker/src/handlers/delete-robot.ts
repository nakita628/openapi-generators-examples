import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteRobotResponseSchema } from '../components'

export const postDeleteRobot = os
  .route({
    method: 'POST',
    path: '/deleteRobot',
    description:
      '<p>Deletes a robot.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      robot: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (ARN) of the robot.'),
      ),
    }),
  )
  .output(DeleteRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
