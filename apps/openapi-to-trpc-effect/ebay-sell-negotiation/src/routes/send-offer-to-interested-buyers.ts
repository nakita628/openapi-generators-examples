import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateOffersRequestSchema,
  SendOfferToInterestedBuyersCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sendOfferToInterestedBuyersRouter = t.router({
  postSendOfferToInterestedBuyers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateOffersRequestSchema.annotate({
          description: 'Send offer to eligible items request.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendOfferToInterestedBuyersCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
