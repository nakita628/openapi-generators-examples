import { os } from '@orpc/server'
import * as v from 'valibot'
import { ScalingPolicyListStubSchema, ScalingPolicySchema } from '../components'

export const getScalingPolicies = os
  .route({ method: 'GET', path: '/scaling/policies', tags: ['Scaling'] })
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
  .output(v.array(ScalingPolicyListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScalingPolicyPolicyID = os
  .route({ method: 'GET', path: '/scaling/policy/{policyID}', tags: ['Scaling'] })
  .input(
    v.object({
      policyID: v.string(),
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
  .output(ScalingPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
