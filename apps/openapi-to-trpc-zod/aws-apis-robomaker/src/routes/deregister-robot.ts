import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeregisterRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const deregisterRobotRouter = t.router({
  postDeregisterRobot: t.procedure
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      }),
    )
    .output(DeregisterRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
