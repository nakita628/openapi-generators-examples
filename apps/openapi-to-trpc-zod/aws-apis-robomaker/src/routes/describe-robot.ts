import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const describeRobotRouter = t.router({
  postDescribeRobot: t.procedure
    .input(
      z.object({
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot to be described.' }),
      }),
    )
    .output(DescribeRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
