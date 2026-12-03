import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeListenerCertificatesRouter = t.router({
  getActionDescribeListenerCertificates: t.procedure
    .input(
      z.object({
        ListenerArn: z.string(),
        Marker: z.string().exactOptional(),
        PageSize: z.int().min(1).max(400).exactOptional(),
        Action: z.literal('DescribeListenerCertificates'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeListenerCertificates: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeListenerCertificates'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
