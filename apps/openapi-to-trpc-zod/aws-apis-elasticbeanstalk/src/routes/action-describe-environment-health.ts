import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EnvironmentHealthAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEnvironmentHealthRouter = t.router({
  getActionDescribeEnvironmentHealth: t.procedure
    .input(
      z.object({
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        EnvironmentId: z.string().exactOptional(),
        AttributeNames: z.array(EnvironmentHealthAttributeSchema).exactOptional(),
        Action: z.literal('DescribeEnvironmentHealth'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentHealth: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeEnvironmentHealth'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
