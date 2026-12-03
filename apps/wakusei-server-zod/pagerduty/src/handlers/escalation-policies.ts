import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  EscalationPolicySchema,
  PaginationSchema,
} from '../components'

export const getEscalationPolicies = os
  .route({
    method: 'GET',
    path: '/escalation_policies',
    tags: ['Escalation Policies'],
    summary: 'List escalation policies',
    description:
      'List all of the existing escalation policies.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
    successDescription: 'A paginated array of escalation policy objects.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
      'user_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      'include[]': z
        .enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'])
        .exactOptional(),
      sort_by: z.enum(['name', 'name:asc', 'name:desc']).default('name').exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ escalation_policies: z.array(EscalationPolicySchema) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEscalationPolicies = os
  .route({
    method: 'POST',
    path: '/escalation_policies',
    tags: ['Escalation Policies'],
    summary: 'Create an escalation policy',
    description:
      'Creates a new escalation policy. At least one escalation rule must be provided.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
    successStatus: 201,
    successDescription: 'The escalation policy that was created.',
  })
  .input(z.object({ escalation_policy: EscalationPolicySchema }))
  .output(z.object({ escalation_policy: EscalationPolicySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEscalationPoliciesId = os
  .route({
    method: 'GET',
    path: '/escalation_policies/{id}',
    tags: ['Escalation Policies'],
    summary: 'Get an escalation policy',
    description:
      'Get information about an existing escalation policy and its rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.read`\n',
    successDescription: 'The escalation policy object.',
  })
  .input(
    z.object({
      id: z.string(),
      'include[]': z
        .enum(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies'])
        .exactOptional(),
    }),
  )
  .output(z.object({ escalation_policy: EscalationPolicySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEscalationPoliciesId = os
  .route({
    method: 'PUT',
    path: '/escalation_policies/{id}',
    tags: ['Escalation Policies'],
    summary: 'Update an escalation policy',
    description:
      'Updates an existing escalation policy and rules.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
    successDescription: 'The escalation policy that was updated.',
  })
  .input(z.object({ id: z.string(), escalation_policy: EscalationPolicySchema }))
  .output(z.object({ escalation_policy: EscalationPolicySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEscalationPoliciesId = os
  .route({
    method: 'DELETE',
    path: '/escalation_policies/{id}',
    tags: ['Escalation Policies'],
    summary: 'Delete an escalation policy',
    description:
      'Deletes an existing escalation policy and rules. The escalation policy must not be in use by any services.\n\nEscalation policies define which user should be alerted at which time.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#escalation-policies)\n\nScoped OAuth requires: `escalation_policies.write`\n',
    successStatus: 204,
    successDescription: 'The escalation policy was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEscalationPoliciesIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/escalation_policies/{id}/audit/records',
    tags: ['Escalation Policies'],
    summary: 'List audit records for an escalation policy',
    description:
      'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
