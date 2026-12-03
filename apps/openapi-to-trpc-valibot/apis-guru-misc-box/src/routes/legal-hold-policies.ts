import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LegalHoldPoliciesSchema, LegalHoldPolicySchema } from '../components'

const t = initTRPC.create()

export const legalHoldPoliciesRouter = t.router({
  getLegalHoldPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          policy_name: v.string(),
          fields: v.array(v.string()),
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(LegalHoldPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHoldPolicies: t.procedure
    .input(
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description for the policy.'),
            v.metadata({ examples: ['A custom policy for the sales team'] }),
          ),
        ),
        filter_ended_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.maxCodePoints(500),
            ),
            v.description(
              'The filter end date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            ),
            v.metadata({ examples: ['2012-12-18T10:53:43-08:00'] }),
          ),
        ),
        filter_started_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.maxCodePoints(500),
            ),
            v.description(
              'The filter start date.\n\nWhen this policy is applied using a `custodian` legal\nhold assignments, it will only apply to file versions\ncreated or uploaded inside of the\ndate range. Other assignment types, such as folders and\nfiles, will ignore the date filter.\n\nRequired if `is_ongoing` is set to `false`.',
            ),
            v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
          ),
        ),
        is_ongoing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether new assignments under this policy should\ncontinue applying to files even after initialization.\n\nWhen this policy is applied using a legal hold assignment,\nit will continue applying the policy to any new file versions\neven after it has been applied.\n\nFor example, if a legal hold assignment is placed on a user\ntoday, and that user uploads a file tomorrow, that file will\nget held. This will continue until the policy is retired.\n\nRequired if no filter dates are set.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        policy_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(254)),
          v.description('The name of the policy.'),
          v.metadata({ examples: ['Sales Policy'] }),
        ),
      }),
    )
    .output(LegalHoldPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPoliciesLegalHoldPolicyId: t.procedure
    .input(v.object({ legal_hold_policy_id: v.string() }))
    .output(LegalHoldPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLegalHoldPoliciesLegalHoldPolicyId: t.procedure
    .input(
      v.object({
        legal_hold_policy_id: v.string(),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description for the policy.'),
            v.metadata({ examples: ['A custom policy for the sales team'] }),
          ),
        ),
        policy_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(254)),
            v.description('The name of the policy.'),
            v.metadata({ examples: ['Sales Policy'] }),
          ),
        ),
        release_notes: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('Notes around why the policy was released.'),
            v.metadata({ examples: ['Required for GDPR'] }),
          ),
        ),
      }),
    )
    .output(LegalHoldPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalHoldPoliciesLegalHoldPolicyId: t.procedure
    .input(v.object({ legal_hold_policy_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
