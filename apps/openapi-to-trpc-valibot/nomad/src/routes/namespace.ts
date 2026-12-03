import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NamespaceCapabilitiesSchema, NamespaceSchema } from '../components'

const t = initTRPC.create()

export const namespaceRouter = t.router({
  postNamespace: t.procedure
    .input(
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamespaceNamespaceName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        namespaceName: v.string(),
      }),
    )
    .output(NamespaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNamespaceNamespaceName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        namespaceName: v.string(),
        Capabilities: v.optional(NamespaceCapabilitiesSchema),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        Meta: v.optional(v.record(v.string(), v.string())),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
        Quota: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNamespaceNamespaceName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        namespaceName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
