import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAccountAttributesRouter = t.router({
  getActionDescribeAccountAttributes: t.procedure
    .input(
      z.object({
        AttributeNames: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeAccountAttributes'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAccountAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
