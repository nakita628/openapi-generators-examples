import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuotaLimitSchema, QuotaSpecSchema } from '../components'

const t = initTRPC.create()

export const quotaRouter = t.router({
  postQuota: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          CreateIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          Description: v.string(),
          Limits: v.array(QuotaLimitSchema),
          ModifyIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          Name: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotaSpecName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        specName: v.string(),
      }),
    )
    .output(QuotaSpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotaSpecName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        specName: v.string(),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        Limits: v.optional(v.array(QuotaLimitSchema)),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuotaSpecName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        specName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
