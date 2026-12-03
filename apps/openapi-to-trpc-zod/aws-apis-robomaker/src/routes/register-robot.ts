import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegisterRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const registerRobotRouter = t.router({
  postRegisterRobot: t.procedure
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
    .output(RegisterRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
