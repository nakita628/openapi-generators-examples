import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateOffersRequestSchema,
  SendOfferToInterestedBuyersCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sendOfferToInterestedBuyersRouter = t.router({
  postSendOfferToInterestedBuyers: t.procedure
    .input(
      v.pipe(CreateOffersRequestSchema, v.description('Send offer to eligible items request.')),
    )
    .output(SendOfferToInterestedBuyersCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
