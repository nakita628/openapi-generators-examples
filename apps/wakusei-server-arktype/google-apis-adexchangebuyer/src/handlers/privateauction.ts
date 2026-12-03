import { os } from '@orpc/server'
import { type } from 'arktype'
import { MarketplaceNoteSchema } from '../components'

export const postPrivateauctionPrivateAuctionIdUpdateproposal = os
  .route({
    method: 'POST',
    path: '/privateauction/{privateAuctionId}/updateproposal',
    tags: ['marketplaceprivateauction'],
    description: 'Update a given private auction proposal',
    successDescription: 'Successful response',
  })
  .input(
    type({
      privateAuctionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'externalDealId?': type('string').describe('The externalDealId of the deal to be updated.'),
      'note?': MarketplaceNoteSchema,
      'proposalRevisionNumber?': type('string').describe(
        'The current revision number of the proposal to be updated.',
      ),
      'updateAction?': type('string').describe(
        'The proposed action on the private auction proposal.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
