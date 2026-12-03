import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeSimulationApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationApplicationRouter = t.router({
  postDescribeSimulationApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the simulation application.' }),
        applicationVersion: z
          .string()
          .regex(/(\$LATEST)|[0-9]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The version of the simulation application to describe.' })
          .exactOptional(),
      }),
    )
    .output(DescribeSimulationApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
