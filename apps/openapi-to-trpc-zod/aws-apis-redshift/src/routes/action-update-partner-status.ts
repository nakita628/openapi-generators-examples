import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdatePartnerStatusRouter = t.router({
  getActionUpdatePartnerStatus: t.procedure
    .input(
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255),
        Status: z.enum(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure']),
        StatusMessage: z
          .string()
          .regex(/^[\x20-\x7E]+$/)
          .max(262144)
          .exactOptional(),
        Action: z.literal('UpdatePartnerStatus'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdatePartnerStatus: t.procedure
    .input(z.object({ Action: z.literal('UpdatePartnerStatus'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
