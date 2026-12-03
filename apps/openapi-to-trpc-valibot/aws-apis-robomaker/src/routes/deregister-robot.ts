import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeregisterRobotResponseSchema } from '../components'

const t = initTRPC.create()

export const deregisterRobotRouter = t.router({
  postDeregisterRobot: t.procedure
    .input(
      v.object({
        fleet: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the fleet.'),
        ),
        robot: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the robot.'),
        ),
      }),
    )
    .output(DeregisterRobotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
