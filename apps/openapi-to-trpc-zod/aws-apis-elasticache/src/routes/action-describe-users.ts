import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeUsersRouter = t.router({
  getActionDescribeUsers: t.procedure
    .input(
      z.object({
        Engine: z
          .string()
          .regex(/[a-zA-Z]*/)
          .exactOptional(),
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1)
          .exactOptional(),
        Filters: z.array(FilterSchema).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsers'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUsers: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsers'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
