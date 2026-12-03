import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistExemptTargetsRouter = t.router({
  getCollaborationWhitelistExemptTargets: t.procedure
    .input(
      v.partial(
        v.object({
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
    .output(CollaborationAllowlistExemptTargetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistExemptTargets: t.procedure
    .input(
      v.object({
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user to exempt.'),
              v.metadata({ examples: ['23522323'] }),
            ),
          }),
          v.description('The user to exempt.'),
        ),
      }),
    )
    .output(CollaborationAllowlistExemptTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(v.object({ collaboration_whitelist_exempt_target_id: v.string() }))
    .output(CollaborationAllowlistExemptTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId: t.procedure
    .input(v.object({ collaboration_whitelist_exempt_target_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
