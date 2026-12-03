import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PolicyCreateRequestSchema,
  PolicyListResponseSchema,
  PolicyResponseSchema,
  PolicyUpdateParamsSchema,
} from '../components'

export const getPoliciesId = os
  .route({
    method: 'GET',
    path: '/policies/{id}',
    tags: ['Policies'],
    summary: 'Show Policy',
    successDescription: 'Policy Response',
  })
  .input(v.object({ id: v.string() }))
  .output(PolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPoliciesId = os
  .route({
    method: 'PUT',
    path: '/policies/{id}',
    tags: ['Policies'],
    summary: 'Update a Policy',
    description:
      'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
    successDescription: 'Policy Response',
  })
  .input(v.object({ id: v.string(), policy: PolicyUpdateParamsSchema }))
  .output(PolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePoliciesId = os
  .route({
    method: 'DELETE',
    path: '/policies/{id}',
    tags: ['Policies'],
    summary: 'Delete a Policy',
    successDescription: 'Policy Response',
  })
  .input(v.object({ id: v.string() }))
  .output(PolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPoliciesId = os
  .route({
    method: 'PATCH',
    path: '/policies/{id}',
    tags: ['Policies'],
    summary: 'Update a Policy',
    description:
      'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
    successDescription: 'Policy Response',
  })
  .input(v.object({ id: v.string(), policy: PolicyUpdateParamsSchema }))
  .output(PolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPolicies = os
  .route({
    method: 'GET',
    path: '/policies',
    tags: ['Policies'],
    summary: 'List Policies',
    successDescription: 'Policy Response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      group_id: v.optional(v.string()),
      resource_id: v.optional(v.string()),
    }),
  )
  .output(PolicyListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPolicies = os
  .route({
    method: 'POST',
    path: '/policies',
    tags: ['Policies'],
    summary: 'Create Policy',
    description:
      'Creates a Policy.\n\nA Policy is enabled by default. Pass `is_disabled: true` to create it disabled, so it grants no access until enabled.\n\nEnterprise accounts with the `device_posture` entitlement can include\n`policy.postures`, a boolean expression of `and`, `or`, `not`, and typed\nprovider-field comparisons. Postures and all `policy.conditions` must hold\ntogether. For example:\n\n```json\n{"policy": {"group_id": "00000000-0000-0000-0000-000000000001",\n  "resource_id": "00000000-0000-0000-0000-000000000002",\n  "postures": {"and": [\n    {"field": "intune.enrolled", "op": "is", "value": true},\n    {"field": "intune.compliance_state", "op": "is", "value": "compliant"}\n  ]}}}\n```\n\nNon-empty `conditions` without the `policy_conditions` entitlement return\n403. Omit `postures` or use null for no posture requirement. Non-null\npostures without the entitlement return 403. Invalid expressions return 422 with\ndetails in `validation_errors.postures`. See `PolicyPostureNode` for the\ncomplete field catalog, operator types, platform behavior, and limits.\n`GET /posture_fields` lists the same fields as structured data.\n',
    successStatus: 201,
    successDescription: 'Policy Response',
  })
  .input(PolicyCreateRequestSchema)
  .output(PolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
