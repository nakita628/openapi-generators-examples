import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeWorldResponseSchema } from '../components'

const t = initTRPC.create()

export const describeWorldRouter = t.router({
  postDescribeWorld: t.procedure
    .input(
      z.object({
        world: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({
            description: 'The Amazon Resource Name (arn) of the world you want to describe.',
          }),
      }),
    )
    .output(DescribeWorldResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
