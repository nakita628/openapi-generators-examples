import { os } from '@orpc/server'
import * as z from 'zod'
import { ScalingPolicyListStubSchema, ScalingPolicySchema } from '../components'

export const getScalingPolicies = os
  .route({ method: 'GET', path: '/scaling/policies', tags: ['Scaling'] })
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
  .output(z.array(ScalingPolicyListStubSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScalingPolicyPolicyID = os
  .route({ method: 'GET', path: '/scaling/policy/{policyID}', tags: ['Scaling'] })
  .input(
    z.object({
      policyID: z.string(),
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
  .output(ScalingPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
