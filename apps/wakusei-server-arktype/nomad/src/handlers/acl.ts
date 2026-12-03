import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclPolicies = os
  .route({ method: 'GET', path: '/acl/policies', tags: ['ACL'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(ACLPolicyListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclPolicyPolicyName = os
  .route({ method: 'GET', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    type({
      policyName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(ACLPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclPolicyPolicyName = os
  .route({ method: 'POST', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    type({
      policyName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Description?': type('string'),
      'JobACL?': JobACLSchema,
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Name?': type('string'),
      'Rules?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAclPolicyPolicyName = os
  .route({ method: 'DELETE', path: '/acl/policy/{policyName}', tags: ['ACL'] })
  .input(
    type({
      policyName: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclToken = os
  .route({ method: 'GET', path: '/acl/token', tags: ['ACL'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclTokenTokenAccessor = os
  .route({ method: 'GET', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    type({
      tokenAccessor: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenTokenAccessor = os
  .route({ method: 'POST', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    type({
      tokenAccessor: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'AccessorID?': type('string'),
      'CreateIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'CreateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ExpirationTTL?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ExpirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'Global?': type('boolean'),
      'ModifyIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'Name?': type('string'),
      'Policies?': type('string[]'),
      'Roles?': type(ACLTokenRoleLinkSchema).array(),
      'SecretID?': type('string'),
      'Type?': type('string'),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAclTokenTokenAccessor = os
  .route({ method: 'DELETE', path: '/acl/token/{tokenAccessor}', tags: ['ACL'] })
  .input(
    type({
      tokenAccessor: type('string'),
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenOnetime = os
  .route({ method: 'POST', path: '/acl/token/onetime', tags: ['ACL'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
    }),
  )
  .output(OneTimeTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAclTokenOnetimeExchange = os
  .route({ method: 'POST', path: '/acl/token/onetime/exchange', tags: ['ACL'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'idempotency_token?': type('string'),
      'OneTimeSecretID?': type('string'),
    }),
  )
  .output(ACLTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAclTokens = os
  .route({ method: 'GET', path: '/acl/tokens', tags: ['ACL'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(ACLTokenListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
