import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceUpdateStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeServiceUpdatesRouter = t.router({
  getActionDescribeServiceUpdates: t.procedure
    .input(
      z.object({
        ServiceUpdateName: z.string().exactOptional(),
        ServiceUpdateStatus: z.array(ServiceUpdateStatusSchema).max(3).exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeServiceUpdates'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeServiceUpdates: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeServiceUpdates'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
