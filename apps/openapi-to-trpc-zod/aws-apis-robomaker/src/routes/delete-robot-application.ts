import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteRobotApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRobotApplicationRouter = t.router({
  postDeleteRobotApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the the robot application.' }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the robot application to delete.' })
          .exactOptional(),
      }),
    )
    .output(DeleteRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
