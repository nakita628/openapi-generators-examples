import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MarketplaceNoteSchema } from '../components'

const t = initTRPC.create()

export const privateauctionRouter = t.router({
  postPrivateauctionPrivateAuctionIdUpdateproposal: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        privateAuctionId: v.string(),
        externalDealId: v.optional(
          v.pipe(v.string(), v.description('The externalDealId of the deal to be updated.')),
        ),
        note: v.optional(
          v.pipe(MarketplaceNoteSchema, v.description('Optional note to be added.')),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
