import { os } from '@orpc/server'
import { type } from 'arktype'
import { ScalingPolicyListStubSchema, ScalingPolicySchema } from '../components'

export const getScalingPolicies = os
  .route({ method: 'GET', path: '/scaling/policies', tags: ['Scaling'] })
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
  .output(type(ScalingPolicyListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScalingPolicyPolicyID = os
  .route({ method: 'GET', path: '/scaling/policy/{policyID}', tags: ['Scaling'] })
  .input(
    type({
      policyID: type('string'),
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
  .output(ScalingPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
