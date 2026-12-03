import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistEntriesRouter = t.router({
  getCollaborationWhitelistEntries: t.procedure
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
    .output(CollaborationAllowlistEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistEntries: t.procedure
    .input(
      v.object({
        direction: v.pipe(
          v.picklist(['inbound', 'outbound', 'both']),
          v.description('The direction in which to allow collaborations.'),
          v.metadata({ examples: ['inbound'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The domain to add to the list of allowed domains.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    )
    .output(CollaborationAllowlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(v.object({ collaboration_whitelist_entry_id: v.string() }))
    .output(CollaborationAllowlistEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(v.object({ collaboration_whitelist_entry_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
