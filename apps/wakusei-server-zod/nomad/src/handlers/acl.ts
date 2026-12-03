import { os } from '@orpc/server'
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

export const postAclBootstrap = os
  .route({ method: 'POST', path: '/acl/bootstrap', tags: ['ACL'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclPolicies = os
  .route({ method: 'GET', path: '/acl/policies', tags: ['ACL'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(ACLPolicyListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclPolicyPolicyName = os
  .route({ method: 'GET', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    z.object({
      policyName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(ACLPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclPolicyPolicyName = os
  .route({ method: 'POST', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    z.object({
      policyName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      CreateIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Description: z.string().exactOptional(),
      JobACL: JobACLSchema.exactOptional(),
      ModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
      Name: z.string().exactOptional(),
      Rules: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAclPolicyPolicyName = os
  .route({ method: 'DELETE', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    z.object({
      policyName: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclToken = os
  .route({ method: 'GET', path: '/acl/token', tags: ['ACL'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclTokenTokenAccessor = os
  .route({ method: 'GET', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    z.object({
      tokenAccessor: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenTokenAccessor = os
  .route({ method: 'POST', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    z.object({
      tokenAccessor: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAclTokenTokenAccessor = os
  .route({ method: 'DELETE', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    z.object({
      tokenAccessor: z.string(),
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenOnetime = os
  .route({ method: 'POST', path: '/acl/token/onetime', tags: ['ACL'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  )
  .output(OneTimeTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenOnetimeExchange = os
  .route({ method: 'POST', path: '/acl/token/onetime/exchange', tags: ['ACL'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
      OneTimeSecretID: z.string().exactOptional(),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclTokens = os
  .route({ method: 'GET', path: '/acl/tokens', tags: ['ACL'] })
  .input(
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      wait: z.string().exactOptional(),
      stale: z.string().exactOptional(),
      prefix: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(ACLTokenListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
