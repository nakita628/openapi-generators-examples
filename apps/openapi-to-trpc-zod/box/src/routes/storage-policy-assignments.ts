import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StoragePolicyAssignmentSchema, StoragePolicyAssignmentsSchema } from '../components'

const t = initTRPC.create()

export const storagePolicyAssignmentsRouter = t.router({
  getStoragePolicyAssignments: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        resolved_for_type: z.enum(['user', 'enterprise']),
        resolved_for_id: z.string(),
      }),
    )
    .output(StoragePolicyAssignmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoragePolicyAssignments: t.procedure
    .input(
      z.object({
        storage_policy: z
          .object({
            type: z
              .literal('storage_policy')
              .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
            id: z
              .string()
              .meta({
                description: 'The ID of the storage policy to assign.',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The storage policy to assign to the user or\nenterprise.' }),
        assigned_to: z
          .object({
            type: z
              .enum(['user', 'enterprise'])
              .meta({ description: 'The type to assign the policy to.', examples: ['user'] }),
            id: z
              .string()
              .meta({ description: 'The ID of the user or enterprise.', examples: ['9987987'] }),
          })
          .meta({ description: 'The user or enterprise to assign the storage\npolicy to.' }),
      }),
    )
    .output(StoragePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(z.object({ storage_policy_assignment_id: z.string() }))
    .output(StoragePolicyAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(
      z.object({
        storage_policy_assignment_id: z.string(),
        storage_policy: z
          .object({
            type: z
              .literal('storage_policy')
              .meta({ description: 'The type to assign.', examples: ['storage_policy'] }),
            id: z
              .string()
              .meta({
                description: 'The ID of the storage policy to assign.',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The storage policy to assign to the user or\nenterprise.' }),
      }),
    )
    .output(StoragePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoragePolicyAssignmentsStoragePolicyAssignmentId: t.procedure
    .input(z.object({ storage_policy_assignment_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
