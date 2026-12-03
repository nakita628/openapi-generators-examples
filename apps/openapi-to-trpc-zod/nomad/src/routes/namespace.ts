import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NamespaceCapabilitiesSchema, NamespaceSchema } from '../components'

const t = initTRPC.create()

export const namespaceRouter = t.router({
  postNamespace: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamespaceNamespaceName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        namespaceName: z.string(),
      }),
    )
    .output(NamespaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNamespaceNamespaceName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        namespaceName: z.string(),
        Capabilities: NamespaceCapabilitiesSchema.exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        Meta: z.record(z.string(), z.string()).exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
        Quota: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNamespaceNamespaceName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        namespaceName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
