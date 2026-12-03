import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeWorldResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldRouter = t.router({
  postDescribeWorld: t.procedure
    .input(
      v.object({
        world: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world you want to describe.'),
        ),
      }),
    )
    .output(DescribeWorldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
