import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRobotApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeRobotApplicationRouter = t.router({
  postDescribeRobotApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the robot application.' }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the robot application to describe.' })
          .exactOptional(),
      }),
    )
    .output(DescribeRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
