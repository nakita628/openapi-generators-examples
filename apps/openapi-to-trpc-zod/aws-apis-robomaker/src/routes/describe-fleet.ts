import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFleetRouter = t.router({
  postDescribeFleet: t.procedure
    .input(
      z.object({
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      }),
    )
    .output(DescribeFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
