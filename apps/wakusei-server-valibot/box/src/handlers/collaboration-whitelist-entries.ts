import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

export const getCollaborationWhitelistEntries = os
  .route({
    method: 'GET',
    path: '/collaboration_whitelist_entries',
    tags: ['Domain restrictions for collaborations'],
    summary: 'List allowed collaboration domains',
    description:
      'Returns the list domains that have been deemed safe to create collaborations\nfor within the current enterprise.',
    successDescription: 'Returns a collection of domains that are allowed for collaboration.',
  })
  .input(
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(CollaborationAllowlistEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollaborationWhitelistEntries = os
  .route({
    method: 'POST',
    path: '/collaboration_whitelist_entries',
    tags: ['Domain restrictions for collaborations'],
    summary: 'Add domain to list of allowed collaboration domains',
    description: 'Creates a new entry in the list of allowed domains to allow\ncollaboration for.',
    successDescription: 'Returns a new entry on the list of allowed domains.',
  })
  .input(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description('The domain to add to the list of allowed domains.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      direction: v.pipe(
        v.picklist(['inbound', 'outbound', 'both']),
        v.description('The direction in which to allow collaborations.'),
        v.metadata({ examples: ['inbound'] }),
      ),
    }),
  )
  .output(CollaborationAllowlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollaborationWhitelistEntriesCollaborationWhitelistEntryId = os
  .route({
    method: 'GET',
    path: '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
    tags: ['Domain restrictions for collaborations'],
    summary: 'Get allowed collaboration domain',
    description:
      'Returns a domain that has been deemed safe to create collaborations\nfor within the current enterprise.',
    successDescription: 'Returns an entry on the list of allowed domains.',
  })
  .input(v.object({ collaboration_whitelist_entry_id: v.string() }))
  .output(CollaborationAllowlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId = os
  .route({
    method: 'DELETE',
    path: '/collaboration_whitelist_entries/{collaboration_whitelist_entry_id}',
    tags: ['Domain restrictions for collaborations'],
    summary: 'Remove domain from list of allowed collaboration domains',
    description:
      'Removes a domain from the list of domains that have been deemed safe to create\ncollaborations for within the current enterprise.',
    successStatus: 204,
    successDescription: 'A blank response is returned if the entry was\nsuccessfully deleted.',
  })
  .input(v.object({ collaboration_whitelist_entry_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
