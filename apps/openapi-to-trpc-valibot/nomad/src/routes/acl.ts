import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    )
    .output(ACLTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(v.array(ACLPolicyListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclPolicyPolicyName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        policyName: v.string(),
      }),
    )
    .output(ACLPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclPolicyPolicyName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        policyName: v.string(),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Description: v.optional(v.string()),
        JobACL: v.optional(JobACLSchema),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
        Rules: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAclPolicyPolicyName: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        policyName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclToken: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(ACLTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclTokenTokenAccessor: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        tokenAccessor: v.string(),
      }),
    )
    .output(ACLTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclTokenTokenAccessor: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        tokenAccessor: v.string(),
        AccessorID: v.optional(v.string()),
        CreateIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        CreateTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ExpirationTTL: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ExpirationTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Global: v.optional(v.boolean()),
        ModifyIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(18446744073709552000)),
        ),
        Name: v.optional(v.string()),
        Policies: v.optional(v.array(v.string())),
        Roles: v.optional(v.array(ACLTokenRoleLinkSchema)),
        SecretID: v.optional(v.string()),
        Type: v.optional(v.string()),
      }),
    )
    .output(ACLTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAclTokenTokenAccessor: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        idempotency_token: v.optional(v.string()),
        tokenAccessor: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclTokenOnetime: t.procedure
    .input(
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    )
    .output(OneTimeTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAclTokenOnetimeExchange: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          OneTimeSecretID: v.string(),
        }),
      ),
    )
    .output(ACLTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAclTokens: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(v.array(ACLTokenListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
