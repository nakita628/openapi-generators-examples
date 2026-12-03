import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      fleet: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (ARN) of the fleet.'),
      robot: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (ARN) of the robot.'),
    }),
  )
  .output(RegisterRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
