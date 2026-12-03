import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRobotRouter = t.router({
  postDeleteRobot: t.procedure
    .input(
      v.object({
        robot: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the robot.'),
        ),
      }),
    )
    .output(DeleteRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
