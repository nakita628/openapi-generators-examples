import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FileVersionLegalHoldsSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
} from '../components'

const t = initTRPC.create()

export const legalHoldPolicyAssignmentsRouter = t.router({
  getLegalHoldPolicyAssignments: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        assign_to_type: z.enum(['file', 'file_version', 'folder', 'user']).exactOptional(),
        assign_to_id: z.string().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(LegalHoldPolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHoldPolicyAssignments: t.procedure
    .input(
      z.object({
        assign_to: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of item to assign the policy to',
                examples: ['6564564'],
              }),
            type: z
              .enum(['file', 'file_version', 'folder', 'user'])
              .meta({
                description: 'The type of item to assign the policy to',
                examples: ['folder'],
              }),
          })
          .meta({ description: 'The item to assign the policy to' }),
        policy_id: z
          .string()
          .meta({ description: 'The ID of the policy to assign.', examples: ['123244'] }),
      }),
    )
    .output(LegalHoldPolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(z.object({ legal_hold_policy_assignment_id: z.string() }))
    .output(LegalHoldPolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId: t.procedure
    .input(z.object({ legal_hold_policy_assignment_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold: t.procedure
    .input(
      z.object({
        legal_hold_policy_assignment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold: t.procedure
    .input(
      z.object({
        legal_hold_policy_assignment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
