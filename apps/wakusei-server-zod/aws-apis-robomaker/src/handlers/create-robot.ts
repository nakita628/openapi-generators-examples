import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z
        .string()
        .regex(/[a-zA-Z0-9_\-]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The name for the robot.' }),
      architecture: z
        .enum(['X86_64', 'ARM64', 'ARMHF'])
        .meta({ description: 'The target architecture of the robot.' }),
      greengrassGroupId: z
        .string()
        .regex(/.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Greengrass group id.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the robot.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateRobotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
