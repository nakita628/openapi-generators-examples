import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(DeregisterRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
