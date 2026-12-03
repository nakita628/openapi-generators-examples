import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFleetRouter = t.router({
  postDescribeFleet: t.procedure
    .input(
      v.object({
        fleet: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the fleet.'),
        ),
      }),
    )
    .output(DescribeFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
