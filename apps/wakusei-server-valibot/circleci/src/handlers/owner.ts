import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ownerID: v.string(),
      context: v.string(),
      status: v.optional(v.string()),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      branch: v.optional(v.string()),
      project_id: v.optional(v.string()),
      build_number: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(DecisionLogSchema))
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
    v.object({
      ownerID: v.string(),
      context: v.string(),
      input: v.string(),
      metadata: v.optional(v.object({})),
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
  .input(v.object({ ownerID: v.string(), context: v.string() }))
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
  .input(v.object({ ownerID: v.string(), context: v.string(), enabled: v.optional(v.boolean()) }))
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
  .input(v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }))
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
  .input(v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }))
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
  .input(v.object({ ownerID: v.string(), context: v.string() }))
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
    v.object({
      ownerID: v.string(),
      context: v.string(),
      dry: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      policies: v.optional(
        v.record(v.string(), v.pipe(v.string(), v.description('policy content'))),
      ),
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
  .input(v.object({ ownerID: v.string(), context: v.string(), policyName: v.string() }))
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
