import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ACLPolicyListStubSchema,
  ACLPolicySchema,
  ACLTokenListStubSchema,
  ACLTokenRoleLinkSchema,
  ACLTokenSchema,
  JobACLSchema,
  OneTimeTokenSchema,
} from '../components'

const t = initTRPC.create()

export const aclRouter = t.router({
  postAclBootstrap: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclPolicies: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ACLPolicyListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclPolicyPolicyName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        policyName: z.string(),
      }),
    )
    .output(ACLPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclPolicyPolicyName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        policyName: z.string(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Description: z.string().exactOptional(),
        JobACL: JobACLSchema.exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
        Rules: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAclPolicyPolicyName: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        policyName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclToken: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclTokenTokenAccessor: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        tokenAccessor: z.string(),
      }),
    )
    .output(ACLTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclTokenTokenAccessor: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        tokenAccessor: z.string(),
        AccessorID: z.string().exactOptional(),
        CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        CreateTime: z.iso.datetime({ offset: true }).exactOptional(),
        ExpirationTTL: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ExpirationTime: z.iso.datetime({ offset: true }).exactOptional(),
        Global: z.boolean().exactOptional(),
        ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Name: z.string().exactOptional(),
        Policies: z.array(z.string()).exactOptional(),
        Roles: z.array(ACLTokenRoleLinkSchema).exactOptional(),
        SecretID: z.string().exactOptional(),
        Type: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAclTokenTokenAccessor: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        tokenAccessor: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclTokenOnetime: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    )
    .output(OneTimeTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclTokenOnetimeExchange: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        OneTimeSecretID: z.string().exactOptional(),
      }),
    )
    .output(ACLTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclTokens: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(ACLTokenListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
