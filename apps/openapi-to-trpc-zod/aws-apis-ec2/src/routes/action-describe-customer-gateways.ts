import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CustomerGatewayIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCustomerGatewaysRouter = t.router({
  getActionDescribeCustomerGateways: t.procedure
    .input(
      z.object({
        CustomerGatewayId: z
          .array(z.intersection(CustomerGatewayIdSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeCustomerGateways'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCustomerGateways: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeCustomerGateways'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
