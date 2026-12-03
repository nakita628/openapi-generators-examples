import { os } from '@orpc/server'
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

export const postAclBootstrap = os
  .route({ method: 'POST', path: '/acl/bootstrap', tags: ['ACL'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclPolicies = os
  .route({ method: 'GET', path: '/acl/policies', tags: ['ACL'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(ACLPolicyListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclPolicyPolicyName = os
  .route({ method: 'GET', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    v.object({
      policyName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(ACLPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclPolicyPolicyName = os
  .route({ method: 'POST', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    v.object({
      policyName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAclPolicyPolicyName = os
  .route({ method: 'DELETE', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    v.object({
      policyName: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclToken = os
  .route({ method: 'GET', path: '/acl/token', tags: ['ACL'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclTokenTokenAccessor = os
  .route({ method: 'GET', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    v.object({
      tokenAccessor: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenTokenAccessor = os
  .route({ method: 'POST', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    v.object({
      tokenAccessor: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAclTokenTokenAccessor = os
  .route({ method: 'DELETE', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    v.object({
      tokenAccessor: v.string(),
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenOnetime = os
  .route({ method: 'POST', path: '/acl/token/onetime', tags: ['ACL'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
    }),
  )
  .output(OneTimeTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenOnetimeExchange = os
  .route({ method: 'POST', path: '/acl/token/onetime/exchange', tags: ['ACL'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      idempotency_token: v.optional(v.string()),
      OneTimeSecretID: v.optional(v.string()),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclTokens = os
  .route({ method: 'GET', path: '/acl/tokens', tags: ['ACL'] })
  .input(
    v.object({
      region: v.optional(v.string()),
      namespace: v.optional(v.string()),
      wait: v.optional(v.string()),
      stale: v.optional(v.string()),
      prefix: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      next_token: v.optional(v.string()),
    }),
  )
  .output(v.array(ACLTokenListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
