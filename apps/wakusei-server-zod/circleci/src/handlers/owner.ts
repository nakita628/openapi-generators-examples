import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BundleDiffSchema,
  DecisionLogSchema,
  DecisionSchema,
  DecisionSettingsSchema,
  PolicyBundleSchema,
  PolicySchema,
} from '../components'

export const getOwnerOwnerIDContextContextDecision = os
  .route({
    method: 'GET',
    path: '/owner/{ownerID}/context/{context}/decision',
    tags: ['Policy Management'],
    summary: "Retrieves the owner's decision audit logs.",
    description:
      "This endpoint will return a list of decision audit logs that were made using this owner's policies.",
    successDescription: 'Decision logs successfully retrieved.',
  })
  .input(
    z.object({
      ownerID: z.string(),
      context: z.string(),
      status: z.string().exactOptional(),
      after: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      branch: z.string().exactOptional(),
      project_id: z.string().exactOptional(),
      build_number: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DecisionLogSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOwnerOwnerIDContextContextDecision = os
  .route({
    method: 'POST',
    path: '/owner/{ownerID}/context/{context}/decision',
    tags: ['Policy Management'],
    summary: 'Makes a decision',
    description:
      "This endpoint will evaluate input data (config+metadata) against owner's stored policies and return a decision.",
    successDescription:
      'Decision rendered by applying the policy against the provided data. Response will be modeled by the data and rego processed.',
  })
  .input(
    z.object({
      ownerID: z.string(),
      context: z.string(),
      input: z.string(),
      metadata: z.object({}).exactOptional(),
    }),
  )
  .output(DecisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnerOwnerIDContextContextDecisionSettings = os
  .route({
    method: 'GET',
    path: '/owner/{ownerID}/context/{context}/decision/settings',
    tags: ['Policy Management'],
    summary: 'Get the decision settings',
    description:
      'This endpoint retrieves the current decision settings (eg enable/disable policy evaluation)',
    successDescription: 'Decision settings successfully retrieved.',
  })
  .input(z.object({ ownerID: z.string(), context: z.string() }))
  .output(DecisionSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOwnerOwnerIDContextContextDecisionSettings = os
  .route({
    method: 'PATCH',
    path: '/owner/{ownerID}/context/{context}/decision/settings',
    tags: ['Policy Management'],
    summary: 'Set the decision settings',
    description:
      'This endpoint allows modifying decision settings (eg enable/disable policy evaluation)',
    successDescription: 'Decision settings successfully set.',
  })
  .input(
    z.object({ ownerID: z.string(), context: z.string(), enabled: z.boolean().exactOptional() }),
  )
  .output(DecisionSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnerOwnerIDContextContextDecisionDecisionID = os
  .route({
    method: 'GET',
    path: '/owner/{ownerID}/context/{context}/decision/{decisionID}',
    tags: ['Policy Management'],
    summary: "Retrieves the owner's decision audit log by given decisionID",
    description: 'This endpoint will retrieve a decision for a given decision log ID',
    successDescription: 'Decision log successfully retrieved.',
  })
  .input(z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }))
  .output(DecisionLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle = os
  .route({
    method: 'GET',
    path: '/owner/{ownerID}/context/{context}/decision/{decisionID}/policy-bundle',
    tags: ['Policy Management'],
    summary: 'Retrieves Policy Bundle for a given decision log ID',
    description: 'This endpoint will retrieve a policy bundle for a given decision log ID',
    successDescription: 'Policy-Bundle retrieved successfully for given decision log ID',
  })
  .input(z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }))
  .output(PolicyBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnerOwnerIDContextContextPolicyBundle = os
  .route({
    method: 'GET',
    path: '/owner/{ownerID}/context/{context}/policy-bundle',
    tags: ['Policy Management'],
    summary: 'Retrieves Policy Bundle',
    description: 'This endpoint will retrieve a policy bundle',
    successDescription: 'Policy-Bundle retrieved successfully.',
  })
  .input(z.object({ ownerID: z.string(), context: z.string() }))
  .output(PolicyBundleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOwnerOwnerIDContextContextPolicyBundle = os
  .route({
    method: 'POST',
    path: '/owner/{ownerID}/context/{context}/policy-bundle',
    tags: ['Policy Management'],
    summary: 'Creates policy bundle for the context',
    description: 'This endpoint replaces the current policy bundle with the provided policy bundle',
    successDescription: 'Policy-Bundle diff successfully returned.',
  })
  .input(
    z.object({
      ownerID: z.string(),
      context: z.string(),
      dry: z.stringbool().exactOptional(),
      policies: z
        .record(z.string(), z.string().meta({ description: 'policy content' }))
        .exactOptional(),
    }),
  )
  .output(BundleDiffSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOwnerOwnerIDContextContextPolicyBundlePolicyName = os
  .route({
    method: 'GET',
    path: '/owner/{ownerID}/context/{context}/policy-bundle/{policyName}',
    tags: ['Policy Management'],
    summary: 'Retrieves a policy document',
    description: 'This endpoint will retrieve a policy document.',
    successDescription: 'Policy retrieved successfully.',
  })
  .input(z.object({ ownerID: z.string(), context: z.string(), policyName: z.string() }))
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
