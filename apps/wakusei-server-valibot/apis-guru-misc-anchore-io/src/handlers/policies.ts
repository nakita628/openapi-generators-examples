import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      detail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      policyId: v.string(),
      detail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      policyId: v.string(),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_updated: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      policy_source: v.optional(
        v.pipe(v.string(), v.description('Source location of where the policy bundle originated')),
      ),
      policybundle: v.optional(PolicyBundleSchema),
      userId: v.optional(
        v.pipe(v.string(), v.description('UserId of the user that owns the bundle')),
      ),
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
  .input(v.object({ policyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
