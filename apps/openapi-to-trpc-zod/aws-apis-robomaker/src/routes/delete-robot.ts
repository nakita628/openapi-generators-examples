import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRobotRouter = t.router({
  postDeleteRobot: t.procedure
    .input(
      z.object({
        robot: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot.' }),
      }),
    )
    .output(DeleteRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
