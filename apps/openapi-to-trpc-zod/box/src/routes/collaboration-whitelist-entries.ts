import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistEntriesRouter = t.router({
  getCollaborationWhitelistEntries: t.procedure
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
    .output(CollaborationAllowlistEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistEntries: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({
            description: 'The domain to add to the list of allowed domains.',
            examples: ['example.com'],
          }),
        direction: z
          .enum(['inbound', 'outbound', 'both'])
          .meta({
            description: 'The direction in which to allow collaborations.',
            examples: ['inbound'],
          }),
      }),
    )
    .output(CollaborationAllowlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(z.object({ collaboration_whitelist_entry_id: z.string() }))
    .output(CollaborationAllowlistEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(z.object({ collaboration_whitelist_entry_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
