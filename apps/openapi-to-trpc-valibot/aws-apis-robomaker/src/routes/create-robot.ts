import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateRobotResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createRobotRouter = t.router({
  postCreateRobot: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
