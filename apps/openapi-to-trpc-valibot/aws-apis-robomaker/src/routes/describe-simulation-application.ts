import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeSimulationApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationApplicationRouter = t.router({
  postDescribeSimulationApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The application information for the simulation application.'),
        ),
        applicationVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(\$LATEST)|[0-9]*/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The version of the simulation application to describe.'),
          ),
        ),
      }),
    )
    .output(DescribeSimulationApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
