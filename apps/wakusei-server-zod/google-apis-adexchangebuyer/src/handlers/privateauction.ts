import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      privateAuctionId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      externalDealId: z
        .string()
        .meta({ description: 'The externalDealId of the deal to be updated.' })
        .exactOptional(),
      note: MarketplaceNoteSchema.exactOptional(),
      proposalRevisionNumber: z
        .string()
        .meta({ description: 'The current revision number of the proposal to be updated.' })
        .exactOptional(),
      updateAction: z
        .string()
        .meta({ description: 'The proposed action on the private auction proposal.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
