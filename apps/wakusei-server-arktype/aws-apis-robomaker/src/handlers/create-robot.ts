import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateRobotResponseSchema, TagValueSchema } from '../components'

export const postCreateRobot = os
  .route({
    method: 'POST',
    path: '/createRobot',
    description:
      '<p>Creates a robot.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[a-zA-Z0-9_\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name for the robot.'),
      architecture: type("'X86_64' | 'ARM64' | 'ARMHF'").describe(
        'The target architecture of the robot.',
      ),
      greengrassGroupId: type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Greengrass group id.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A map that contains tag keys and tag values that are attached to the robot.',
      ),
    }),
  )
  .output(CreateRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
