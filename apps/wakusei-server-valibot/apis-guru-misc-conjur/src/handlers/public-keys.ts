import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const getPublicKeysAccountKindIdentifier = os
  .route({
    method: 'GET',
    path: '/public_keys/{account}/{kind}/{identifier}',
    tags: ['public keys'],
    summary: 'Shows all public keys for a resource.',
    description:
      'Shows all public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format.\nReturns an empty string if the resource does not exist, to prevent attackers from determining whether a resource exists.\n',
    successDescription:
      'Public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format. Empty string if the resource does not exist',
  })
  .input(v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
