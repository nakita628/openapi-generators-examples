import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'policy_name?': type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description for the policy.'),
      'filter_ended_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
      'filter_started_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
        ),
      'is_ongoing?': type('boolean').describe(
        'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
      ),
      policy_name: type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the policy.'),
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
  .input(type({ legal_hold_policy_id: type('string') }))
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
    type({
      legal_hold_policy_id: type('string'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('A description for the policy.'),
      'policy_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the policy.'),
      'release_notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('Notes around why the policy was released.'),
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
  .input(type({ legal_hold_policy_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
