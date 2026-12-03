import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StoragePolicyAssignmentSchema, StoragePolicyAssignmentsSchema } from '../components'

const t = initTRPC.create()

export const storagePolicyAssignmentsRouter = t.router({
  getStoragePolicyAssignments: t.procedure
    .input(
      v.object({
        marker: v.optional(v.string()),
        resolved_for_type: v.picklist(['user', 'enterprise']),
        resolved_for_id: v.string(),
      }),
    )
    .output(StoragePolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoragePolicyAssignments: t.procedure
    .input(
      v.object({
        storage_policy: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('storage_policy'),
              v.description('The type to assign.'),
              v.metadata({ examples: ['storage_policy'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the storage policy to assign.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The storage policy to assign to the user or\nenterprise.'),
        ),
        assigned_to: v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['user', 'enterprise']),
              v.description('The type to assign the policy to.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the user or enterprise.'),
              v.metadata({ examples: ['9987987'] }),
            ),
          }),
          v.description('The user or enterprise to assign the storage\npolicy to.'),
        ),
      }),
    )
    .output(StoragePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(v.object({ storage_policy_assignment_id: v.string() }))
    .output(StoragePolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(
      v.object({
        storage_policy_assignment_id: v.string(),
        storage_policy: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('storage_policy'),
              v.description('The type to assign.'),
              v.metadata({ examples: ['storage_policy'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the storage policy to assign.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The storage policy to assign to the user or\nenterprise.'),
        ),
      }),
    )
    .output(StoragePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(v.object({ storage_policy_assignment_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
