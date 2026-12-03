import { os } from '@orpc/server'
import * as v from 'valibot'
import { RegisterRobotResponseSchema } from '../components'

export const postRegisterRobot = os
  .route({
    method: 'POST',
    path: '/registerRobot',
    description:
      '<p>Registers a robot with a fleet.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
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
  .output(RegisterRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
