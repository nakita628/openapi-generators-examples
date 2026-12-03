import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LegalHoldPoliciesSchema, LegalHoldPolicySchema } from '../components'

const t = initTRPC.create()

export const legalHoldPoliciesRouter = t.router({
  getLegalHoldPolicies: t.procedure
    .input(
      z.object({
        policy_name: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(LegalHoldPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHoldPolicies: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPoliciesLegalHoldPolicyId: t.procedure
    .input(z.object({ legal_hold_policy_id: z.string() }))
    .output(LegalHoldPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLegalHoldPoliciesLegalHoldPolicyId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalHoldPoliciesLegalHoldPolicyId: t.procedure
    .input(z.object({ legal_hold_policy_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
