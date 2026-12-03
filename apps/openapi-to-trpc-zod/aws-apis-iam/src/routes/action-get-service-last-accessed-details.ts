import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetServiceLastAccessedDetailsRouter = t.router({
  getActionGetServiceLastAccessedDetails: t.procedure
    .input(
      z.object({
        JobId: z.string().length(36),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Action: z.literal('GetServiceLastAccessedDetails'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLastAccessedDetails: t.procedure
    .input(
      z.object({
        Action: z.literal('GetServiceLastAccessedDetails'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
