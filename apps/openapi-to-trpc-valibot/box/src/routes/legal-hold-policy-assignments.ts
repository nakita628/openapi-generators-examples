import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FileVersionsOnHoldSchema,
  FilesOnHoldSchema,
  LegalHoldPolicyAssignmentFilterFieldSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
} from '../components'

const t = initTRPC.create()

export const legalHoldPolicyAssignmentsRouter = t.router({
  getLegalHoldPolicyAssignments: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        assign_to_type: v.optional(
          v.picklist([
            'file',
            'file_version',
            'folder',
            'user',
            'ownership',
            'interactions',
            'metadata_template',
          ]),
        ),
        assign_to_id: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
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
        ),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(LegalHoldPolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHoldPolicyAssignments: t.procedure
    .input(
      v.object({
        policy_id: v.pipe(
          v.string(),
          v.description('The ID of the policy to assign.'),
          v.metadata({ examples: ['123244'] }),
        ),
        assign_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist([
                'file',
                'file_version',
                'folder',
                'user',
                'ownership',
                'interactions',
                'metadata_template',
              ]),
              v.description('The type of item to assign the policy to.'),
              v.metadata({ examples: ['folder'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of item to assign the policy to.'),
              v.metadata({ examples: ['6564564'] }),
            ),
          }),
          v.description('The item to assign the policy to.'),
        ),
        filter_fields: v.optional(
          v.pipe(
            v.array(LegalHoldPolicyAssignmentFilterFieldSchema),
            v.description(
              'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
            ),
          ),
        ),
      }),
    )
    .output(LegalHoldPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(v.object({ legal_hold_policy_assignment_id: v.string() }))
    .output(LegalHoldPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(v.object({ legal_hold_policy_assignment_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold: t.procedure
    .input(
      v.object({
        legal_hold_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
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
        ),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(FilesOnHoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold: t.procedure
    .input(
      v.object({
        legal_hold_policy_assignment_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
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
        ),
        fields: v.optional(v.array(v.string())),
      }),
    )
    .output(FileVersionsOnHoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
