import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicyBundleListSchema, PolicyBundleRecordSchema, PolicyBundleSchema } from '../components'

export const getPolicies = os
  .route({
    method: 'GET',
    path: '/policies',
    tags: ['Policies'],
    summary: 'List policies',
    description: 'List all saved policy bundles',
    successDescription: 'Policy listing',
  })
  .input(z.object({ detail: z.stringbool().exactOptional() }))
  .output(PolicyBundleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPolicies = os
  .route({
    method: 'POST',
    path: '/policies',
    tags: ['Policies'],
    summary: 'Add a new policy',
    description: 'Adds a new policy bundle to the system',
    successDescription: 'Saved bundle',
  })
  .input(PolicyBundleSchema)
  .output(PolicyBundleRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPoliciesPolicyId = os
  .route({
    method: 'GET',
    path: '/policies/{policyId}',
    tags: ['Policies'],
    summary: 'Get specific policy',
    description: 'Get the policy bundle content',
    successDescription: 'A list with a single fetched policy bundle record',
  })
  .input(z.object({ policyId: z.string(), detail: z.stringbool().exactOptional() }))
  .output(PolicyBundleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesPolicyId = os
  .route({
    method: 'PUT',
    path: '/policies/{policyId}',
    tags: ['Policies'],
    summary: 'Update policy',
    description: 'Update/replace and existing policy',
    successDescription: 'A list with a single updated policy bundle record',
  })
  .input(
    z.object({
      policyId: z.string(),
      active: z.stringbool().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).exactOptional(),
      policy_source: z
        .string()
        .meta({ description: 'Source location of where the policy bundle originated' })
        .exactOptional(),
      policybundle: PolicyBundleSchema.exactOptional(),
      userId: z
        .string()
        .meta({ description: 'UserId of the user that owns the bundle' })
        .exactOptional(),
    }),
  )
  .output(PolicyBundleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesPolicyId = os
  .route({
    method: 'DELETE',
    path: '/policies/{policyId}',
    tags: ['Policies'],
    summary: 'Delete policy',
    description: 'Delete the specified policy',
    successDescription: 'Delete success',
  })
  .input(z.object({ policyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
