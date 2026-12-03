import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEventCategoriesRouter = t.router({
  getActionDescribeEventCategories: t.procedure
    .input(
      z.object({
        SourceType: z.string().exactOptional(),
        Filters: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        Action: z.literal('DescribeEventCategories'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEventCategories: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeEventCategories'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
