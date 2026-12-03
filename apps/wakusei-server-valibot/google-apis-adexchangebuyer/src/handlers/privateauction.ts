import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      privateAuctionId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      externalDealId: v.optional(
        v.pipe(v.string(), v.description('The externalDealId of the deal to be updated.')),
      ),
      note: v.optional(MarketplaceNoteSchema),
      proposalRevisionNumber: v.optional(
        v.pipe(
          v.string(),
          v.description('The current revision number of the proposal to be updated.'),
        ),
      ),
      updateAction: v.optional(
        v.pipe(v.string(), v.description('The proposed action on the private auction proposal.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
