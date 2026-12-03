import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationSchema,
  HubCollaborationsSchema,
} from '../components'

const t = initTRPC.create()

export const hubCollaborationsRouter = t.router({
  getHubCollaborations: t.procedure
    .input(
      v.object({
        hub_id: v.string(),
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
      }),
    )
    .output(HubCollaborationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubCollaborations: t.procedure
    .input(HubCollaborationCreateRequestSchema)
    .output(HubCollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubCollaborationsHubCollaborationId: t.procedure
    .input(v.object({ hub_collaboration_id: v.string() }))
    .output(HubCollaborationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubCollaborationsHubCollaborationId: t.procedure
    .input(
      v.object({
        hub_collaboration_id: v.string(),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
            ),
            v.metadata({ examples: ['editor'] }),
          ),
        ),
      }),
    )
    .output(HubCollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubCollaborationsHubCollaborationId: t.procedure
    .input(v.object({ hub_collaboration_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
