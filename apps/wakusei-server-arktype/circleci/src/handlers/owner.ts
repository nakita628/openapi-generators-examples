import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ownerID: type('string'),
      context: type('string'),
      'status?': type('string'),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'branch?': type('string'),
      'project_id?': type('string'),
      'build_number?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(DecisionLogSchema).array())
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
    type({
      ownerID: type('string'),
      context: type('string'),
      input: type('string'),
      'metadata?': type({}),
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
  .input(type({ ownerID: type('string'), context: type('string') }))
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
  .input(type({ ownerID: type('string'), context: type('string'), 'enabled?': type('boolean') }))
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
  .input(type({ ownerID: type('string'), context: type('string'), decisionID: type('string') }))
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
  .input(type({ ownerID: type('string'), context: type('string'), decisionID: type('string') }))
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
  .input(type({ ownerID: type('string'), context: type('string') }))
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
    type({
      ownerID: type('string'),
      context: type('string'),
      'dry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'policies?': type({ '[string]': type('string').describe('policy content') }),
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
  .input(type({ ownerID: type('string'), context: type('string'), policyName: type('string') }))
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
