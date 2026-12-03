import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistExemptTargetsRouter = t.router({
  getCollaborationWhitelistExemptTargets: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(CollaborationAllowlistExemptTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistExemptTargets: t.procedure
    .input(
      z.object({
        user: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the user to exempt.', examples: ['23522323'] }),
          })
          .meta({ description: 'The user to exempt.' }),
      }),
    )
    .output(CollaborationAllowlistExemptTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(z.object({ collaboration_whitelist_exempt_target_id: z.string() }))
    .output(CollaborationAllowlistExemptTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(z.object({ collaboration_whitelist_exempt_target_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
