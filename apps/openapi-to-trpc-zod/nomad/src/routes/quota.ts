import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuotaLimitSchema, QuotaSpecSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  postQuota: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        Limits: z.array(QuotaLimitSchema).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotaSpecName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        specName: z.string(),
      }),
    )
    .output(QuotaSpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotaSpecName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        specName: z.string(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        Limits: z.array(QuotaLimitSchema).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotaSpecName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        specName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
