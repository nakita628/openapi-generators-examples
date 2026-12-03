import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MarketplaceNoteSchema } from '../components'

const t = initTRPC.create()

export const privateauctionRouter = t.router({
  postPrivateauctionPrivateAuctionIdUpdateproposal: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        privateAuctionId: z.string(),
        externalDealId: z
          .string()
          .meta({ description: 'The externalDealId of the deal to be updated.' })
          .exactOptional(),
        note: MarketplaceNoteSchema.meta({
          description: 'Optional note to be added.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
