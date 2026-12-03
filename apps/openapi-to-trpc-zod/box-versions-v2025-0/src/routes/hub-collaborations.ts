import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HubCollaborationCreateRequestSchema,
  HubCollaborationSchema,
  HubCollaborationsSchema,
} from '../components'

const t = initTRPC.create()

export const hubCollaborationsRouter = t.router({
  getHubCollaborations: t.procedure
    .input(
      z.object({
        hub_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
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
    .input(z.object({ hub_collaboration_id: z.string() }))
    .output(HubCollaborationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHubCollaborationsHubCollaborationId: t.procedure
    .input(
      z.object({
        hub_collaboration_id: z.string(),
        role: z
          .string()
          .meta({
            description:
              'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
            examples: ['editor'],
          })
          .exactOptional(),
      }),
    )
    .output(HubCollaborationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHubCollaborationsHubCollaborationId: t.procedure
    .input(z.object({ hub_collaboration_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
