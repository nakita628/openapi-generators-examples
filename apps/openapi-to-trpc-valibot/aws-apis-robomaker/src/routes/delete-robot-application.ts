import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteRobotApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRobotApplicationRouter = t.router({
  postDeleteRobotApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the the robot application.'),
        ),
        applicationVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(\$LATEST)|[0-9]*/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The version of the robot application to delete.'),
          ),
        ),
      }),
    )
    .output(DeleteRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
