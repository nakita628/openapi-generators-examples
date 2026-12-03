import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
      'user_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      'include[]': v.optional(
        v.picklist(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
      ),
      sort_by: v.optional(v.optional(v.picklist(['name', 'name:asc', 'name:desc']), 'name')),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.object({ escalation_policies: v.array(EscalationPolicySchema) }),
    ]),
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
  .input(v.object({ escalation_policy: EscalationPolicySchema }))
  .output(v.object({ escalation_policy: EscalationPolicySchema }))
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
    v.object({
      id: v.string(),
      'include[]': v.optional(
        v.picklist(['services', 'teams', 'targets', 'escalation_rule_assignment_strategies']),
      ),
    }),
  )
  .output(v.object({ escalation_policy: EscalationPolicySchema }))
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
  .input(v.object({ id: v.string(), escalation_policy: EscalationPolicySchema }))
  .output(v.object({ escalation_policy: EscalationPolicySchema }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
