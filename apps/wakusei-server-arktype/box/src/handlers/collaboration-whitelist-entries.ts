import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      domain: type('string').describe('The domain to add to the list of allowed domains.'),
      direction: type("'inbound' | 'outbound' | 'both'").describe(
        'The direction in which to allow collaborations.',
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
  .input(type({ collaboration_whitelist_entry_id: type('string') }))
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
  .input(type({ collaboration_whitelist_entry_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
