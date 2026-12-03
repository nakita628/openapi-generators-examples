import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateRobotResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createRobotRouter = t.router({
  postCreateRobot: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
