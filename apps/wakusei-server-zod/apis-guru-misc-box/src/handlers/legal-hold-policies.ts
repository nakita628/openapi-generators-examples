import { os } from '@orpc/server'
import * as z from 'zod'
import { LegalHoldPoliciesSchema, LegalHoldPolicySchema } from '../components'

export const getLegalHoldPolicies = os
  .route({
    method: 'GET',
    path: '/legal_hold_policies',
    tags: ['Legal hold policies'],
    summary: 'List all legal hold policies',
    description: 'Retrieves a list of legal hold policies that belong to\nan enterprise.',
    successDescription: 'Returns a list of legal hold policies.',
  })
  .input(
    z.object({
      policy_name: z.string().exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(LegalHoldPoliciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalHoldPolicies = os
  .route({
    method: 'POST',
    path: '/legal_hold_policies',
    tags: ['Legal hold policies'],
    summary: 'Create legal hold policy',
    description: 'Create a new legal hold policy.',
    successStatus: 201,
    successDescription: 'Returns a new legal hold policy object.',
  })
  .input(
    z.object({
      description: z
        .string()
        .max(500)
        .meta({
          description: 'A description for the policy.',
          examples: ['A custom policy for the sales team'],
        })
        .exactOptional(),
      filter_ended_at: z.iso
        .datetime({ offset: true })
        .max(500)
        .meta({
          description:
            'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
          examples: ['2012-12-18T10:53:43-08:00'],
        })
        .exactOptional(),
      filter_started_at: z.iso
        .datetime({ offset: true })
        .max(500)
        .meta({
          description:
            'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
          examples: ['2012-12-12T10:53:43-08:00'],
        })
        .exactOptional(),
      is_ongoing: z
        .boolean()
        .meta({
          description:
            'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
          examples: [true],
        })
        .exactOptional(),
      policy_name: z
        .string()
        .max(254)
        .meta({ description: 'The name of the policy.', examples: ['Sales Policy'] }),
    }),
  )
  .output(LegalHoldPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHoldPoliciesLegalHoldPolicyId = os
  .route({
    method: 'GET',
    path: '/legal_hold_policies/{legal_hold_policy_id}',
    tags: ['Legal hold policies'],
    summary: 'Get legal hold policy',
    description: 'Retrieve a legal hold policy.',
    successDescription: 'Returns a legal hold policy object.',
  })
  .input(z.object({ legal_hold_policy_id: z.string() }))
  .output(LegalHoldPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLegalHoldPoliciesLegalHoldPolicyId = os
  .route({
    method: 'PUT',
    path: '/legal_hold_policies/{legal_hold_policy_id}',
    tags: ['Legal hold policies'],
    summary: 'Update legal hold policy',
    description: 'Update legal hold policy.',
    successDescription: 'Returns a new legal hold policy object.',
  })
  .input(
    z.object({
      legal_hold_policy_id: z.string(),
      description: z
        .string()
        .max(500)
        .meta({
          description: 'A description for the policy.',
          examples: ['A custom policy for the sales team'],
        })
        .exactOptional(),
      policy_name: z
        .string()
        .max(254)
        .meta({ description: 'The name of the policy.', examples: ['Sales Policy'] })
        .exactOptional(),
      release_notes: z
        .string()
        .max(500)
        .meta({
          description: 'Notes around why the policy was released.',
          examples: ['Required for GDPR'],
        })
        .exactOptional(),
    }),
  )
  .output(LegalHoldPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegalHoldPoliciesLegalHoldPolicyId = os
  .route({
    method: 'DELETE',
    path: '/legal_hold_policies/{legal_hold_policy_id}',
    tags: ['Legal hold policies'],
    summary: 'Remove legal hold policy',
    description:
      'Delete an existing legal hold policy.\n\nThis is an asynchronous process. The policy will not be\nfully deleted yet when the response returns.',
    successStatus: 202,
    successDescription: 'A blank response is returned if the policy was\nsuccessfully deleted.',
  })
  .input(z.object({ legal_hold_policy_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
