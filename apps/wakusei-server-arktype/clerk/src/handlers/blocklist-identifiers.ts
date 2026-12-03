import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  DeletedObjectSchema,
} from '../components'

export const getBlocklistIdentifiers = os
  .route({
    method: 'GET',
    path: '/blocklist_identifiers',
    tags: ['Allow-list / Block-list'],
    summary: 'List all identifiers on the block-list',
    description: 'Get a list of all identifiers which are not allowed to access an instance',
    successDescription: 'Success',
  })
  .output(BlocklistIdentifiersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlocklistIdentifiers = os
  .route({
    method: 'POST',
    path: '/blocklist_identifiers',
    tags: ['Allow-list / Block-list'],
    summary: 'Add identifier to the block-list',
    description: 'Create an identifier that is blocked from accessing an instance',
    successDescription: 'Success',
  })
  .input(
    type({
      identifier: type('string').describe(
        'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      ),
      '+': 'reject',
    }),
  )
  .output(BlocklistIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlocklistIdentifiersIdentifierId = os
  .route({
    method: 'DELETE',
    path: '/blocklist_identifiers/{identifier_id}',
    tags: ['Allow-list / Block-list'],
    summary: 'Delete identifier from block-list',
    description: 'Delete an identifier from the instance block-list',
    successDescription: 'Deleted Object',
  })
  .input(type({ identifier_id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
