import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name for the robot.'),
      ),
      architecture: v.pipe(
        v.picklist(['X86_64', 'ARM64', 'ARMHF']),
        v.description('The target architecture of the robot.'),
      ),
      greengrassGroupId: v.pipe(
        v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Greengrass group id.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the robot.',
          ),
        ),
      ),
    }),
  )
  .output(CreateRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
